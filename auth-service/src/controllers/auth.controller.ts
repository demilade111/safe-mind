import { asyncHandler } from "@safe-mind/http";
import { currentUser } from "@safe-mind/verify-token";
import type { LoginInput, SignupInput } from "../validators/auth.validator";
import * as authService from "../services/auth.service";

export const signup = asyncHandler(async (req, res) => {
  const result = await authService.signup(req.body as SignupInput);
  res.status(201).json(result);
});

export const login = asyncHandler(async (req, res) => {
  const result = await authService.login(req.body as LoginInput);
  res.json(result);
});

export const me = asyncHandler(async (req, res) => {
  const user = await authService.getMe(currentUser(req).sub);
  res.json(user);
});
