import {
  createUser,
  findUserByEmail,
  findUserById,
} from "@src/services/user.service";
import {
  loginValidation,
  registerValidation,
} from "@src/validations/auth.scheme";
import { Request, Response } from "express";
import asyncHandler from "express-async-handler";
import argon2 from "argon2";
import { AppError } from "@src/lib/app-error.class";
import { dropRefreshToken, generateToken } from "@src/utils/token-generator";
import jwt from "jsonwebtoken";

export const register = asyncHandler(async (req: Request, res: Response) => {
  const validationValues = registerValidation.parse(req.body);

  await createUser(validationValues);
  res.status(201).json({ message: "User created successfully" });
});

export const login = asyncHandler(async (req: Request, res: Response) => {
  const { email, password } = loginValidation.parse(req.body);

  const user = await findUserByEmail(email, {
    id: true,
    password_hash: true,
    email: true,
  });

  const isValid = await argon2.verify(user.password_hash, password);
  if (!isValid) throw new AppError("Invalid Password", 401);

  const { accessToken, refreshToken } = await generateToken(user);
  res.cookie("refreshToken", refreshToken, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "strict",
    maxAge: 30 * 24 * 60 * 60 * 1000,
  });
  res.cookie("accessToken", accessToken, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "strict",
    maxAge: 1 * 24 * 60 * 1000,
  });
  res.status(200).json({ message: "Logged in successfully" });
});

export const refreshTokens = asyncHandler(
  async (req: Request, res: Response) => {
    const token = req.cookies.refreshToken;

    console.log(token);

    if (!token || token === null)
      throw new AppError("There is no token in cookie", 401);

    const payload = jwt.verify(token, process.env.JWT_REFRESH_SECRET!) as {
      id: string;
    };

    if (!payload) throw new AppError("Invalid token", 401);

    const user = await findUserById(payload.id, {
      id: true,
      refresh_hash: true,
    });

    if (!user.refresh_hash) throw new AppError("User not have token", 404);

    const tokenVerify = await argon2.verify(user.refresh_hash, token);

    if (!tokenVerify) throw new AppError("Invalid token", 401);

    const { accessToken, refreshToken } = await generateToken(user);

    console.log("New: " + refreshToken);

    res.cookie("refreshToken", refreshToken, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "strict",
      maxAge: 30 * 24 * 60 * 60 * 1000,
    });
    res.cookie("accessToken", accessToken, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "strict",
      maxAge: 1 * 24 * 60 * 1000,
    });
    res.status(200).json({ message: "Tokens refrsh in successfully" });
  }
);

export const logout = asyncHandler(async (req: Request, res: Response) => {
  if (!req.user) throw new AppError("Invalid token. Please log in again.", 401);
  await dropRefreshToken(req.user.id);

  res.clearCookie("refreshToken");
  res.clearCookie("accessToken");
  res.json("Logout successfully");
});

export const getMe = asyncHandler(async (req: Request, res: Response) => {
  if (!req.user) throw new AppError("Invalid token. Please log in again.", 401);
  res.json(req.user);
});
