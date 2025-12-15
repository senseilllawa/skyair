import { Prisma, PrismaClient } from "@prisma/client";
import { AppError } from "@src/lib/app-error.class";
import { registerValidation } from "@src/validations/auth.scheme";
import { z } from "zod";
import argon2 from "argon2";
import { randomUUID } from "crypto";

const prisma = new PrismaClient();

export const createUser = async ({
  email,
  password,
  username,
}: z.infer<typeof registerValidation>) => {
  const existingUser = await prisma.jwt_users.findUnique({
    where: { email },
    select: { email: true },
  });

  if (email == existingUser?.email)
    throw new AppError("User with this email already exists", 400);

  const passwordHash = await argon2.hash(password);

  await prisma.jwt_users.create({
    data: { username, email, password_hash: passwordHash, id: randomUUID() },
  });
};

export const findUserByEmail = async (
  email: string,
  select: Prisma.jwt_usersSelect
) => {
  const user = await prisma.jwt_users.findUnique({ where: { email }, select });

  if (!user) throw new AppError("User not found!", 404);

  return user;
};

export const findUserById = async (
  id: string,
  select: Prisma.jwt_usersSelect
) => {
  const user = await prisma.jwt_users.findUnique({ where: { id }, select });

  if (!user) throw new AppError("User not found!", 404);

  return user;
};
