import { Request, Response } from "express";
import { AuthRequest } from "@safe-mind/verify-token";
import { createLogger } from "@safe-mind/logger";
import { AppError } from "../errors/AppError";
import * as matchingService from "../services/matching.service";

const log = createLogger("matching-service");

export async function getMentors(req: Request, res: Response) {
  const { sub } = (req as AuthRequest).user;
  try {
    const mentors = await matchingService.getMentorList(sub);
    return res.status(200).json(mentors);
  } catch (err) {
    if (err instanceof AppError) {
      return res.status(err.statusCode).json({ error: err.message });
    }
    log.error("getMentors error:", err);
    return res.status(500).json({ error: "Internal server error" });
  }
}

export async function selectMentor(req: Request, res: Response) {
  const { sub } = (req as AuthRequest).user;
  const { mentorId } = req.params;
  try {
    const result = await matchingService.selectMentor(sub, mentorId);
    return res.status(201).json(result);
  } catch (err) {
    if (err instanceof AppError) {
      return res.status(err.statusCode).json({ error: err.message });
    }
    log.error("selectMentor error:", err);
    return res.status(500).json({ error: "Internal server error" });
  }
}

export async function getMyMatch(req: Request, res: Response) {
  const { sub } = (req as AuthRequest).user;
  try {
    const results = await matchingService.getActiveMatches(sub);
    return res.status(200).json(results);
  } catch (err) {
    if (err instanceof AppError) {
      return res.status(err.statusCode).json({ error: err.message });
    }
    log.error("getMyMatch error:", err);
    return res.status(500).json({ error: "Internal server error" });
  }
}

export async function getIncomingRequests(req: Request, res: Response) {
  const { sub } = (req as AuthRequest).user;
  try {
    const results = await matchingService.getIncomingRequests(sub);
    return res.status(200).json(results);
  } catch (err) {
    if (err instanceof AppError) {
      return res.status(err.statusCode).json({ error: err.message });
    }
    log.error("getIncomingRequests error:", err);
    return res.status(500).json({ error: "Internal server error" });
  }
}

export async function respondToMatch(req: Request, res: Response) {
  const { sub } = (req as AuthRequest).user;
  const { matchId } = req.params;
  const { action } = req.body as { action: "accept" | "decline" };
  if (action !== "accept" && action !== "decline") {
    return res.status(400).json({ error: "action must be accept or decline" });
  }
  try {
    const result = await matchingService.respondToMatch(sub, matchId, action);
    return res.status(200).json(result);
  } catch (err) {
    if (err instanceof AppError) {
      return res.status(err.statusCode).json({ error: err.message });
    }
    log.error("respondToMatch error:", err);
    return res.status(500).json({ error: "Internal server error" });
  }
}

export async function skipMatch(req: Request, res: Response) {
  const { sub } = (req as AuthRequest).user;
  try {
    const result = await matchingService.skipAndRematch(sub);
    return res.status(200).json(result);
  } catch (err) {
    if (err instanceof AppError) {
      return res.status(err.statusCode).json({ error: err.message });
    }
    log.error("skipMatch error:", err);
    return res.status(500).json({ error: "Internal server error" });
  }
}

export async function acceptMatch(req: Request, res: Response) {
  const { sub } = (req as AuthRequest).user;
  try {
    const result = await matchingService.acceptMatch(sub);
    return res.status(200).json(result);
  } catch (err) {
    if (err instanceof AppError) {
      return res.status(err.statusCode).json({ error: err.message });
    }
    log.error("acceptMatch error:", err);
    return res.status(500).json({ error: "Internal server error" });
  }
}

export async function endMatch(req: Request, res: Response) {
  const { sub } = (req as AuthRequest).user;
  const { matchId } = req.params;
  try {
    const result = await matchingService.endMatch(sub, matchId);
    return res.status(200).json(result);
  } catch (err) {
    if (err instanceof AppError) {
      return res.status(err.statusCode).json({ error: err.message });
    }
    log.error("endMatch error:", err);
    return res.status(500).json({ error: "Internal server error" });
  }
}
