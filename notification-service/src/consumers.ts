import { consume } from "@safe-mind/events";
import { createLogger } from "@safe-mind/logger";
import * as notificationService from "./services/notification.service";

const log = createLogger("notification-service");

type MatchAccepted = { recipientId: string; matchId: string };
type MessageSent = { recipientId: string; roomId: string };

export async function startConsumers(): Promise<void> {
  await consume(
    "notifications",
    ["match.accepted", "message.sent"],
    async (routingKey, payload) => {
      if (routingKey === "match.accepted") {
        const p = payload as MatchAccepted;
        await notificationService.create({
          userId: p.recipientId,
          type: "match",
          title: "Match accepted",
          body: "A mentor accepted your match request.",
          referenceId: p.matchId,
        });
        log.info(`notification created for match ${p.matchId}`);
      } else if (routingKey === "message.sent") {
        const p = payload as MessageSent;
        await notificationService.create({
          userId: p.recipientId,
          type: "message",
          title: "New message",
          body: "You have a new message in your chat.",
          referenceId: p.roomId,
        });
        log.info(`notification created for room ${p.roomId}`);
      }
    }
  );
}
