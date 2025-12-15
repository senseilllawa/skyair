import asyncHandler from "express-async-handler";
import { Response, Request } from "express";
import { hotelOffersSearchValidation } from "@src/validations/hotel.scheme";
import {
  getHotelOfferPricing,
  getHotelOffersByCity,
} from "../services/hotel.service";
import { offerIdValidation } from "@src/validations/main.scheme";

const fetchHotelOffersByCity = asyncHandler(
  async (req: Request, res: Response) => {
    const validationValues = hotelOffersSearchValidation.parse(req.query);

    const responce = await getHotelOffersByCity(validationValues);

    res.json(responce);
  }
);

const fetchHotelOfferPricing = asyncHandler(
  async (req: Request, res: Response) => {
    const validationValues = offerIdValidation.parse(req.params);

    const hotel = await getHotelOfferPricing(validationValues);

    res.json(hotel);
  }
);

export { fetchHotelOffersByCity, fetchHotelOfferPricing };
