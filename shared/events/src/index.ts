import amqp, { Channel } from "amqplib";
import { createLogger } from "@safe-mind/logger";

const log = createLogger("events");
const EXCHANGE = "safemind.events";

let channel: Channel | null = null;
let connecting: Promise<Channel> | null = null;

async function getChannel(): Promise<Channel> {
  if (channel) return channel;
  if (connecting) return connecting;

  connecting = (async () => {
    const url = process.env.RABBITMQ_URL ?? "amqp://localhost:5672";
    const conn = await amqp.connect(url);
    const ch = await conn.createChannel();
    await ch.assertExchange(EXCHANGE, "topic", { durable: true });

    conn.on("close", () => {
      channel = null;
      connecting = null;
      log.error("rabbitmq connection closed");
    });
    conn.on("error", () => {});

    channel = ch;
    return ch;
  })();

  return connecting;
}

export async function publish(routingKey: string, payload: unknown): Promise<void> {
  try {
    const ch = await getChannel();
    ch.publish(EXCHANGE, routingKey, Buffer.from(JSON.stringify(payload)), {
      persistent: true,
    });
  } catch (err) {
    log.error(`failed to publish ${routingKey}:`, err);
  }
}

export async function consume(
  queue: string,
  routingKeys: string[],
  handler: (routingKey: string, payload: any) => Promise<void>
): Promise<void> {
  const ch = await getChannel();
  await ch.assertQueue(queue, { durable: true });
  for (const key of routingKeys) {
    await ch.bindQueue(queue, EXCHANGE, key);
  }

  await ch.consume(queue, async (msg) => {
    if (!msg) return;
    try {
      const payload = JSON.parse(msg.content.toString());
      await handler(msg.fields.routingKey, payload);
      ch.ack(msg);
    } catch (err) {
      log.error("consumer handler failed, requeueing:", err);
      ch.nack(msg, false, true);
    }
  });

  log.info(`consuming queue "${queue}" bound to [${routingKeys.join(", ")}]`);
}
