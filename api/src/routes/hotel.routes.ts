import {
  fetchHotelOfferPricing,
  fetchHotelOffersByCity,
} from "@src/controllers/hotel.controller";
import { Router } from "express";

export const createHotelRoutes = () => {
  const router = Router();

  router.get("/offers", fetchHotelOffersByCity);
  router.get("/offers/:offerId", fetchHotelOfferPricing);

  return router;
};
