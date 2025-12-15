import { AppError } from "@src/lib/app-error.class";
import { findUserById } from "@src/services/user.service";
import { Request, Response, NextFunction } from "express";
import asyncHandler from "express-async-handler";
import jwt from "jsonwebtoken";

export const authMiddleware = asyncHandler(
  async (req: Request, res: Response, next: NextFunction) => {
    const token = req.cookies.accessToken;

    if (!token || token === null)
      throw new AppError("There is no token in cookie", 401);

    try {
      const payload = jwt.verify(token, process.env.JWT_ACCESS_SECRET!) as {
        id: string;
      };

      if (!payload) throw new AppError("Invalid token", 401);

      const user = await findUserById(payload.id, {
        id: true,
        username: true,
        email: true,
        avatar: true,
      });

      req.user = user;

      next();
    } catch (error) {
      console.error("AuthMiddleware Error:", error);
      throw new AppError("Authentication error. Please try again later.", 401);
    }
  }
);
