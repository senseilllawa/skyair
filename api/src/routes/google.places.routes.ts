import { fetchHotelPhoto } from "@src/controllers/google.places.controller";
import { Router } from "express";

export const createGooglePlacesRoutes = () => {
  const router = Router();

  router.get("/photo", fetchHotelPhoto);

  return router;
};
