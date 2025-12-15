import { amadeusAuth } from "@src/controllers/amadeus.controller";
import { Router } from "express";

export const createAmadeusRoutes = () => {
  const router = Router();

  router.get("/auth", amadeusAuth);

  return router;
};
