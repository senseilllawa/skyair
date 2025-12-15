import type { SeatReservationRequest } from "@/shared/types/amadeus.type";
import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import type { Flight, SeatReservation } from "./type";

const BASE_URL = import.meta.env.VITE_BACK_END_BASE_URL;

export const flightApi = createApi({
  reducerPath: "flightApi",
  baseQuery: fetchBaseQuery({
    baseUrl: BASE_URL + "/flight/",
    prepareHeaders: (headers) => {
      const token = localStorage.getItem("accessToken");
      if (token) {
        headers.set("Authorization", `Bearer ${token}`);
      }
      return headers;
    },
  }),
  endpoints: (build) => ({
    getFlightOffers: build.query<
      Flight,
      {
        originLocationCode: string;
        destinationLocationCode: string;
        departureDate: string;
        returnDate?: string;
        adults: number;
        children?: number;
        infants?: number;
        travelClass: "ECONOMY" | "PREMIUM_ECONOMY" | "BUSINESS" | "FIRST";
        currencyCode?: string;
        max?: number;
      }
    >({
      query: (params) => {
        const {
          originLocationCode,
          destinationLocationCode,
          departureDate,
          returnDate,
          adults,
          children,
          infants,
          travelClass,
          currencyCode = "USD",
          max = 10,
        } = params;
        const searchParams = new URLSearchParams({
          originLocationCode,
          destinationLocationCode,
          departureDate,
          adults: adults.toString(),
          travelClass,
          currencyCode,
          max: max.toString(),
        });

        if (returnDate) searchParams.append("returnDate", returnDate);
        if (children !== undefined)
          searchParams.append("children", children.toString());
        if (infants !== undefined)
          searchParams.append("infants", infants.toString());

        return `offers?${searchParams.toString()}`;
      },
    }),

    getSeatMap: build.query<
      SeatReservation,
      { flightId: string; segmentId?: string }
    >({
      query: ({ flightId, segmentId }) => {
        const params = new URLSearchParams();
        if (segmentId) params.append("segmentId", segmentId);
        return `${flightId}/seat-map?${params.toString()}`;
      },
    }),

    reserveSeat: build.mutation<SeatReservation, SeatReservationRequest>({
      query: (body) => ({
        url: `${body.flightId}/reserve-seat`,
        method: "POST",
        body,
      }),
    }),

    confirmBooking: build.mutation<
      { success: boolean },
      {
        reservationId: string;
        paymentMethod: string;
      }
    >({
      query: (body) => ({
        url: "confirm-booking",
        method: "POST",
        body,
      }),
    }),
  }),
});

export const {
  useGetFlightOffersQuery,
  useGetSeatMapQuery,
  useReserveSeatMutation,
  useConfirmBookingMutation,
} = flightApi;
