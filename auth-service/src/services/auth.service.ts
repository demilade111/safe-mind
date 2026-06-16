import bcrypt from "bcrypt";
import { eq } from "drizzle-orm";
import { db } from "../db";
import { users } from "../db/schema";
import { AppError } from "../errors/AppError";
import { SignupInput, LoginInput } from "../validators/auth.validator";
import { Role } from "../db/schema";
import { signToken } from "../lib/jwt";


export async function signup({ email, password, role }: SignupInput) {
  const [existing] = await db
    .select({ id: users.id })
    .from(users)
    .where(eq(users.email, email))
    .limit(1);

  if (existing) {
    throw new AppError("Email already registered. Please log in.", 409);
  }

  const passwordHash = await bcrypt.hash(password, 12);

  const [newUser] = await db
    .insert(users)
    .values({ email, passwordHash, role })
    .returning({ id: users.id, email: users.email, role: users.role });

  const token = signToken(newUser.id, newUser.role);
  return { user: newUser, token };
}

export async function login({ email, password }: LoginInput) {
  const [user] = await db
    .select()
    .from(users)
    .where(eq(users.email, email))
    .limit(1);

  if (!user) {
    throw new AppError("Invalid email or password", 401);
  }

  const passwordMatch = await bcrypt.compare(password, user.passwordHash);
  if (!passwordMatch) {
    throw new AppError("Invalid email or password", 401);
  }

  const token = signToken(user.id, user.role);
  return { user: { id: user.id, email: user.email, role: user.role }, token };
}

export async function getMe(userId: string): Promise<{ id: string; email: string; role: Role }> {
  const [user] = await db
    .select({ id: users.id, email: users.email, role: users.role })
    .from(users)
    .where(eq(users.id, userId))
    .limit(1);

  if (!user) {
    throw new AppError("User not found", 404);
  }

  return user;
}

