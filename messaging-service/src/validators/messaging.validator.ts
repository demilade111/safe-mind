import { z } from "zod";

export const MAX_MESSAGE_LENGTH = 2000;

export const joinRoomSchema = z.object({
  roomId: z.string().uuid(),
});

export const sendMessageSchema = z.object({
  roomId: z.string().uuid(),
  content: z.string().trim().min(1).max(MAX_MESSAGE_LENGTH),
});

export type SendMessageInput = z.infer<typeof sendMessageSchema>;
