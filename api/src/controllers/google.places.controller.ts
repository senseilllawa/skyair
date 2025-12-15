import { enrichHotelWithGoogleData } from "@src/services/google-places.service";
import { hotelPhotoValidation } from "@src/validations/google.place.scheme";
import { Request, Response } from "express";
import asyncHandler from "express-async-handler";

export const fetchHotelPhoto = asyncHandler(
  async (req: Request, res: Response) => {
    const validationValues = hotelPhotoValidation.parse(req.query);

    const responce = await enrichHotelWithGoogleData(validationValues);

    res.json(responce);
  }
);
