import { Request, Response } from "express";
import { createLogger } from "@safe-mind/logger";
import { checkSchema } from "../validators/moderation.validator";
import { AppError } from "../errors/AppError";
import * as moderationService from "../services/moderation.service";

const log = createLogger("moderation-service");

export async function check(req: Request, res: Response) {
  const parsed = checkSchema.safeParse(req.body);
  if (!parsed.success) {
    return res.status(400).json({ error: parsed.error.flatten().fieldErrors });
  }

  try {
    const result = await moderationService.check(
      parsed.data.contentType,
      parsed.data.contentId,
      parsed.data.authorId,
      parsed.data.content
    );
    return res.status(200).json(result);
  } catch (err) {
    log.error("check error:", err);
    return res.status(500).json({ error: "Internal server error" });
  }
}

export async function getFlags(_req: Request, res: Response) {
  try {
    const flags = await moderationService.getPendingFlags();
    return res.status(200).json(flags);
  } catch (err) {
    log.error("getFlags error:", err);
    return res.status(500).json({ error: "Internal server error" });
  }
}

export async function resolveFlag(req: Request, res: Response) {
  const { flagId } = req.params;
  try {
    const flag = await moderationService.resolveFlag(flagId);
    return res.status(200).json(flag);
  } catch (err) {
    if (err instanceof AppError) {
      return res.status(err.statusCode).json({ error: err.message });
    }
    log.error("resolveFlag error:", err);
    return res.status(500).json({ error: "Internal server error" });
  }
}
