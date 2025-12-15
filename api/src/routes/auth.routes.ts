import {
  getMe,
  login,
  logout,
  refreshTokens,
  register,
} from "@src/controllers/auth.controller";
import { authMiddleware } from "@src/middleware/auth-middleware";
import { Router } from "express";

export const createAuthRoutes = () => {
  const router = Router();
  router.post("/login", login);
  router.post("/register", register);
  router.post("/logout", authMiddleware, logout);
  router.post("/refresh", refreshTokens);
  router.get("/me", authMiddleware, getMe);

  return router;
};
