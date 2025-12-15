import { jwt_users, PrismaClient } from "@prisma/client";
import jwt, { SignOptions } from "jsonwebtoken";
import argon2 from "argon2";

const prisma = new PrismaClient();

export const generateToken = async (user: jwt_users) => {
  const payload = { id: user.id };

  const accessToken = jwt.sign(payload, process.env.JWT_ACCESS_SECRET!, {
    expiresIn: process.env.JWT_ACCESS_EXPIRES,
  } as SignOptions);

  const refreshToken = jwt.sign(payload, process.env.JWT_REFRESH_SECRET!, {
    expiresIn: process.env.JWT_REFRESH_EXPIRES,
  } as SignOptions);

  const refreshHash = await argon2.hash(refreshToken);

  await prisma.jwt_users.update({
    where: { id: user.id },
    data: { refresh_hash: refreshHash },
  });

  return Promise.resolve({ accessToken, refreshToken });
};

export const dropRefreshToken = async (id: string) => {
  await prisma.jwt_users.update({
    where: { id },
    data: { refresh_hash: null },
  });
};
