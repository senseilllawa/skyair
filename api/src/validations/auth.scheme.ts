import { z } from "zod";

const loginValidation = z.object({
  email: z.string().email(),
  password: z.string().min(1),
});

const registerValidation = z.object({
  email: z.string().email(),
  username: z.string().min(2),
  password: z.string().min(1),
});

export { loginValidation, registerValidation };
