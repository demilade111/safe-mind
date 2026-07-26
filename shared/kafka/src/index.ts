import { Kafka, Producer, Consumer } from "kafkajs";
import { createLogger } from "@safe-mind/logger";

const log = createLogger("kafka");

const kafka = new Kafka({
  clientId: "safe-mind",
  brokers: (process.env.KAFKA_BROKERS ?? "localhost:9092").split(","),
});

let producer: Producer | null = null;
let connecting: Promise<Producer> | null = null;

async function getProducer(): Promise<Producer> {
  if (producer) return producer;
  if (connecting) return connecting;

  connecting = (async () => {
    const p = kafka.producer();
    await p.connect();
    producer = p;
    return p;
  })();

  return connecting;
}

export async function publishEvent(topic: string, payload: unknown): Promise<void> {
  try {
    const p = await getProducer();
    await p.send({
      topic,
      messages: [{ value: JSON.stringify(payload) }],
    });
  } catch (err) {
    log.error(`failed to publish to ${topic}:`, err);
  }
}

export async function consumeTopic(
  topic: string,
  groupId: string,
  handler: (payload: any) => Promise<void>
): Promise<void> {
  const consumer: Consumer = kafka.consumer({ groupId });
  await consumer.connect();
  await consumer.subscribe({ topic, fromBeginning: false });

  await consumer.run({
    eachMessage: async ({ message }) => {
      if (!message.value) return;
      try {
        const payload = JSON.parse(message.value.toString());
        await handler(payload);
      } catch (err) {
        log.error(`consumer handler failed for ${topic}:`, err);
      }
    },
  });

  log.info(`consuming topic "${topic}" as group "${groupId}"`);
}
