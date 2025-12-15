import type {
  FlightOffersResponse,
  FlightStop,
  SeatReservationResponse,
} from "@/shared/types/amadeus.type";
import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

const BASE_URL = import.meta.env.VITE_BACK_END_BASE_URL;

export const amadeusApi = createApi({
  reducerPath: "amadeusApi",
  baseQuery: fetchBaseQuery({
    baseUrl: BASE_URL + "/amadeus/",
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
      FlightOffersResponse,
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
        let url = `flight-offers?originLocationCode=${originLocationCode}&destinationLocationCode=${destinationLocationCode}&departureDate=${departureDate}&adults=${adults}&travelClass=${travelClass}`;

        if (returnDate) url += `&returnDate=${returnDate}`;
        if (children) url += `&children=${children}`;
        if (infants) url += `&infants=${infants}`;
        if (currencyCode) url += `&currencyCode=${currencyCode}`;
        if (max) url += `&max=${max}`;

        return url;
      },
    }),

    getSeatMap: build.query<
      FlightStop,
      {
        flightId: string;
        segmentId?: string;
      }
    >({
      query: ({ flightId, segmentId }) => {
        let url = `flights/${flightId}/seat-map`;
        if (segmentId) url += `?segmentId=${segmentId}`;
        return url;
      },
    }),

    reserveSeat: build.mutation<
      SeatReservationResponse,
      {
        flightId: string;
        segmentId: string;
        seatNumber: string;
        travelerId: string;
        holdTime?: number;
      }
    >({
      query: (body) => ({
        url: `flights/${body.flightId}/reserve-seat`,
        method: "POST",
        body,
      }),
    }),

    confirmBooking: build.mutation<
      { success: boolean },
      {
        reservationId: string;
        paymentMethod?: string;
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
} = amadeusApi;
