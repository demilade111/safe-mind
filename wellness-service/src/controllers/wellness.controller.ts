import { Request, Response } from "express";
import { AuthRequest } from "@safe-mind/verify-token";
import { createLogger } from "@safe-mind/logger";
import { checkinSchema } from "../validators/wellness.validator";
import { AppError } from "../errors/AppError";
import * as wellnessService from "../services/wellness.service";
import { getCrisisLine as lookupCrisisLine } from "../data/crisisLines";

const log = createLogger("wellness-service");

export async function submitCheckin(req: Request, res: Response) {
  const { sub } = (req as AuthRequest).user;

  const parsed = checkinSchema.safeParse(req.body);
  if (!parsed.success) {
    return res.status(400).json({ error: parsed.error.flatten().fieldErrors });
  }

  try {
    const checkin = await wellnessService.submitCheckin(sub, parsed.data.moodScore, parsed.data.note);
    return res.status(201).json(checkin);
  } catch (err) {
    if (err instanceof AppError) {
      return res.status(err.statusCode).json({ error: err.message });
    }
    log.error("submitCheckin error:", err);
    return res.status(500).json({ error: "Internal server error" });
  }
}

export async function getHistory(req: Request, res: Response) {
  const { sub } = (req as AuthRequest).user;
  try {
    const requested = Number(req.query.limit);
    const limit = Number.isInteger(requested) && requested > 0 ? Math.min(requested, 90) : 30;
    const history = await wellnessService.getHistory(sub, limit);
    return res.status(200).json(history);
  } catch (err) {
    log.error("getHistory error:", err);
    return res.status(500).json({ error: "Internal server error" });
  }
}

export async function getCrisisLine(req: Request, res: Response) {
  const country = String(req.query.country ?? "");
  const line = lookupCrisisLine(country);
  return res.status(200).json(line);
}

export async function getTrends(_req: Request, res: Response) {
  try {
    const trends = await wellnessService.getAnonymizedTrends();
    return res.status(200).json(trends);
  } catch (err) {
    log.error("getTrends error:", err);
    return res.status(500).json({ error: "Internal server error" });
  }
}
