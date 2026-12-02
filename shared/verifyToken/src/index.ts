import { Request, Response, NextFunction } from "express";
import jwt from "jsonwebtoken";

export type Role = "student" | "peer_mentor" | "counselor" | "admin";

export interface TokenPayload {
  sub: string;
  role: Role;
  iat: number;
  exp: number;
}

export interface AuthRequest extends Request {
  user: TokenPayload;
}

export function verifyJwt(token: string): TokenPayload {
  return jwt.verify(token, process.env.JWT_SECRET!) as TokenPayload;
}

export function verifyToken(
  req: Request,
  res: Response,
  next: NextFunction
): void {
  const authHeader = req.headers.authorization;

  if (!authHeader?.startsWith("Bearer ")) {
    res.status(401).json({ error: "Missing or invalid authorization header" });
    return;
  }

  try {
    const payload = verifyJwt(authHeader.slice(7));
    (req as AuthRequest).user = payload;
    next();
  } catch {
    res.status(401).json({ error: "Invalid or expired token" });
  }
}

export function requireRole(...roles: Role[]) {
  return (req: Request, res: Response, next: NextFunction): void => {
    const user = (req as AuthRequest).user;
    if (!user || !roles.includes(user.role)) {
      res.status(403).json({ error: "Forbidden" });
      return;
    }
    next();
  };
}

export function currentUser(req: Request): TokenPayload {
  const user = (req as Partial<AuthRequest>).user;
  if (!user) {
    throw Object.assign(new Error("Request is not authenticated"), { statusCode: 401 });
  }
  return user;
}
