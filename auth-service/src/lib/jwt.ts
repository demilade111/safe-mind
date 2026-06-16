import jwt from "jsonwebtoken";
import { Role } from "../db/schema";

export function signToken(id: string, role: Role): string {
  return jwt.sign({ sub: id, role }, process.env.JWT_SECRET!, {
    expiresIn: "15m",
  });
}
