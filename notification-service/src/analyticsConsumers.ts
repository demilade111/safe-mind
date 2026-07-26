import { consumeTopic } from "@safe-mind/kafka";
import { createLogger } from "@safe-mind/logger";
import * as notificationService from "./services/notification.service";

const log = createLogger("notification-service");

export async function startAnalyticsConsumers(): Promise<void> {
  await consumeTopic("safemind.checkins", "notification-service-checkins", async (payload) => {
    await notificationService.recordAnalyticsEvent("checkin.created", payload);
  });

  await consumeTopic("safemind.posts", "notification-service-posts", async (payload) => {
    await notificationService.recordAnalyticsEvent("post.created", payload);
  });

  log.info("kafka analytics consumers started");
}
