import { enrichHotelWithGoogleData } from "./google-places.service";
import { amadeusClient } from "@src/lib/amadeus.client";
import {
  hotelOffersByIdsValidation,
  hotelOffersSearchValidation,
} from "@src/validations/hotel.scheme";
import z from "zod";
import { AppError } from "@src/lib/app-error.class";
import { offerIdValidation } from "@src/validations/main.scheme";
import { redisClient } from "@src/lib/redis";
import {
  RawHotelPricingResponse,
  RawHotelSearchResponse,
} from "@src/types/hotel.type";
import { normalizeRawHotelResponse } from "@src/mappers/normalize-hotel";

const AMADEUS_HOTEL_LIST_URL =
  "https://api.amadeus.com/v1/reference-data/locations/hotels";

const AMADEUS_HOTEL_OFFERS_URL =
  "https://api.amadeus.com/v3/shopping/hotel-offers";

export const getHotelOffersByCity = async ({
  cityCode,
  cityName,
  adults,
  checkInDate,
  checkOutDate,
  roomQuantity,
  radius,
  radiusUnit,
}: z.infer<typeof hotelOffersSearchValidation>) => {
  const params = {
    cityCode,
    cityName,
    adults,
    checkInDate,
    checkOutDate,
    roomQuantity,
    radius,
    radiusUnit,
  };

  const cacheKey = `hotel_offers:${JSON.stringify(params)}`;
  const cached = await redisClient.get(cacheKey).catch(() => null);
  if (cached) return JSON.parse(cached);

  const hotelList = await getHotelList(cityCode, radius, radiusUnit);
  const hotelIds = hotelList.map((hotel: any) => hotel.hotelId);

  const batchSize = 30;
  const batches = [];

  for (let i = 0; i < hotelIds.length; i += batchSize) {
    batches.push(hotelIds.slice(i, i + batchSize));
  }

  const batchResults = await Promise.all(
    batches.map(async (batch) => {
      try {
        const response = await getHotelOffersByIds({
          hotelIds: batch.join(","),
          adults,
          checkInDate,
          checkOutDate,
          roomQuantity,
        });
        return normalizeRawHotelResponse(response.data) ?? [];
      } catch (error) {
        console.error("Error fetching hotel offers batch:", error);
        return [];
      }
    })
  );

  const allOffers = batchResults.flat();

  const enrichedOffers = await Promise.all(
    allOffers.map(async (hotelOffer) => {
      const googleData = await enrichHotelWithGoogleData({
        hotelName: hotelOffer.name,
        cityName: cityName,
      });

      return {
        ...hotelOffer,
        googlePhoto: googleData.imageUrl,
        googleRating: googleData.googleRating,
      };
    })
  );

  await redisClient
    .setEx(cacheKey, 3600, JSON.stringify(enrichedOffers))
    .catch(() => null);

  return enrichedOffers;
};

export const getHotelOffersByIds = async ({
  hotelIds,
  adults,
  checkInDate,
  checkOutDate,
  roomQuantity,
}: z.infer<typeof hotelOffersByIdsValidation>) => {
  const formattedCheckInDate = checkInDate.toISOString().split("T")[0];
  const formattedCheckOutDate = checkOutDate.toISOString().split("T")[0];

  const response = await amadeusClient.get<RawHotelSearchResponse>(
    AMADEUS_HOTEL_OFFERS_URL,
    {
      params: {
        hotelIds,
        adults,
        checkInDate: formattedCheckInDate,
        checkOutDate: formattedCheckOutDate,
        roomQuantity,
      },
    }
  );

  return response;
};

export const getHotelOfferPricing = async ({
  offerId,
}: z.infer<typeof offerIdValidation>) => {
  const response = await amadeusClient.get<RawHotelPricingResponse>(
    AMADEUS_HOTEL_OFFERS_URL + `/${offerId}`
  );

  return normalizeRawHotelResponse(response.data);
};

export const getHotelList = async (
  cityCode: string,
  radius: number | undefined,
  radiusUnit: string | undefined
) => {
  const response = await amadeusClient.get(
    AMADEUS_HOTEL_LIST_URL + "/by-city",
    { params: { cityCode, radius, radiusUnit } }
  );

  const data = response.data?.data;

  if (!data || data.length === 0)
    throw new AppError("No hotels found in this city!", 404);

  return data;
};
