import { Request, Response } from "express";
import { AuthRequest } from "@safe-mind/verify-token";
import { createLogger } from "@safe-mind/logger";
import { AppError } from "../errors/AppError";
import { signupSchema, loginSchema } from "../validators/auth.validator";
import * as authService from "../services/auth.service";

const log = createLogger("auth-service");

export async function signup(req: Request, res: Response) {
  const result = signupSchema.safeParse(req.body);
  if (!result.success) {
    return res.status(400).json({
      error: "Validation failed",
      details: result.error.flatten().fieldErrors,
    });
  }

  try {
    const { user, token } = await authService.signup(result.data);
    return res.status(201).json({ user, token });
  } catch (err) {
    if (err instanceof AppError) {
      return res.status(err.statusCode).json({ error: err.message });
    }
    log.error("signup error:", err);
    return res.status(500).json({ error: "Internal server error" });
  }
}

export async function login(req: Request, res: Response) {
  const result = loginSchema.safeParse(req.body);
  if (!result.success) {
    return res.status(400).json({
      error: "Validation failed",
      details: result.error.flatten().fieldErrors,
    });
  }

  try {
    const { user, token } = await authService.login(result.data);
    return res.status(200).json({ user, token });
  } catch (err) {
    if (err instanceof AppError) {
      return res.status(err.statusCode).json({ error: err.message });
    }
    log.error("login error:", err);
    return res.status(500).json({ error: "Internal server error" });
  }
}

export async function me(req: Request, res: Response) {
  try {
    const { sub } = (req as AuthRequest).user;
    const user = await authService.getMe(sub);
    return res.status(200).json(user);
  } catch (err) {
    if (err instanceof AppError) {
      return res.status(err.statusCode).json({ error: err.message });
    }
    log.error("me error:", err);
    return res.status(500).json({ error: "Internal server error" });
  }
}
