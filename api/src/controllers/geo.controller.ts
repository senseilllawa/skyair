import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";
import { Request, Response } from "express";
import asyncHandler from "express-async-handler";
import { locationValidation } from "@src/validations/amadeus.scheme";
import { getCountries, getLocation } from "@src/services/geo.service";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

let citiesData: any[] = [];

try {
  const citiesRaw = fs.readFileSync(
    path.join(__dirname, "../data/cities.json"),
    "utf-8"
  );
  citiesData = JSON.parse(citiesRaw);
} catch (err) {
  console.error("Failed to read or parse cities.json:", err);
}

export const fetchCountries = asyncHandler(
  async (req: Request, res: Response) => {
    const countries = await getCountries();
    res.json({ data: countries });
  }
);

export const fetchCities = asyncHandler(async (req: Request, res: Response) => {
  const { countryCode } = req.params;

  if (!countryCode) {
    res.status(400).json({ error: "countryCode is required" });
    return;
  }

  const cities = citiesData.filter(
    (city: any) => city.country_code === countryCode
  );

  res.json({ data: cities });
});

export const fetchLocation = asyncHandler(
  async (req: Request, res: Response) => {
    const validationValues = locationValidation.parse(req.query);

    const locations = await getLocation(validationValues);

    res.json(locations);
  }
);
