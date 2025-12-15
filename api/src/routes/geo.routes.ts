import { Router } from "express";
import {
  fetchLocation,
  fetchCities,
  fetchCountries,
} from "@src/controllers/geo.controller";

export const createGeoRoutes = () => {
  const router = Router();

  router.get("/countries", fetchCountries);
  router.get("/cities/:countryCode", fetchCities);
  router.get("/locations", fetchLocation);

  return router;
};
