import { jwt_users } from "@prisma/index";

declare global {
  namespace Express {
    interface Request {
      user?: jwt_users;
    }
  }
}
