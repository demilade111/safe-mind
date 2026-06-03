import jwt from "jsonwebtoken";

export function signToken(id: string, role: "student" | "counselor"): string {
  return jwt.sign({ sub: id, role }, process.env.JWT_SECRET!, {
    expiresIn: "15m",
  });
}
