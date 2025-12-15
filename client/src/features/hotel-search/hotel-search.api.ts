import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import type { Hotel } from "./type";

const BASE_URL = import.meta.env.VITE_BACK_END_BASE_URL;

export const hotelApi = createApi({
  reducerPath: "hotelApi",
  baseQuery: fetchBaseQuery({ baseUrl: BASE_URL + "/hotel/" }),
  endpoints: (build) => ({
    getHotelOffers: build.query<
      Hotel,
      {
        cityCode: string;
        cityName: string;
        radius?: number;
        radiusUnit?: "KM" | "MILE";
        adults: number;
        checkInDate: string;
        checkOutDate: string;
        roomQuantity: number;
      }
    >({
      query: ({
        cityCode,
        cityName,
        radius = 5,
        radiusUnit = "KM",
        adults,
        checkInDate,
        checkOutDate,
        roomQuantity,
      }) => ({
        url: `offers`,
        params: {
          cityCode,
          cityName,
          radius,
          radiusUnit,
          adults,
          checkInDate,
          checkOutDate,
          roomQuantity,
        },
      }),
    }),
    getHotelPricing: build.query<Hotel, { offerId: string }>({
      query: ({ offerId }) => ({
        url: `offers/${offerId}`,
      }),
    }),
  }),
});

export const { useGetHotelOffersQuery, useGetHotelPricingQuery } = hotelApi;
