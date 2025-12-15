// MyAir1/api/src/validations/flight.scheme.ts

import { z } from "zod";

export const flightOffersSearchValidation = z
  .object({
    originLocationCode: z.string().min(1, "Origin location code is required"),
    destinationLocationCode: z
      .string()
      .min(1, "Destination location code is required"),
    departureDate: z.preprocess(
      (val) => (typeof val === "string" ? new Date(val) : val),
      z.date({ required_error: "Departure date is required" })
    ),
    returnDate: z
      .preprocess(
        (val) => (typeof val === "string" ? new Date(val) : val),
        z.date().optional()
      )
      .refine((val) => val === undefined || !isNaN(val.getTime()), {
        message: "Invalid return date",
      }),
    adults: z.preprocess(
      (val) => Number(val),
      z.number().min(1, { message: "At least one adult is required" })
    ),
    children: z.preprocess(
      (val) => (val === undefined ? undefined : Number(val)),
      z.number().min(0).optional()
    ),
    infants: z.preprocess(
      (val) => (val === undefined ? undefined : Number(val)),
      z.number().min(0).optional()
    ),
    travelClass: z.enum(["ECONOMY", "PREMIUM_ECONOMY", "BUSINESS", "FIRST"]),
    currencyCode: z.string().min(1),
    max: z.preprocess(
      (val) => Number(val),
      z.number().min(1, { message: "Max results is required" })
    ),
  })
  .refine(
    (data) => {
      if (data.infants !== undefined) {
        return data.infants <= data.adults;
      }
      return true;
    },
    {
      message: "Number of infants cannot exceed number of adults",
      path: ["infants"],
    }
  );

// ИСПРАВЛЕНИЕ ЗДЕСЬ: seatNumber теперь может быть null или отсутствовать
export const seatReservationValidation = z.object({
  flightId: z.string().min(1, "Flight ID is required"),
  segmentId: z.string().min(1, "Segment ID is required"),
  seatNumber: z.string().nullable().optional(), // <--- ИСПРАВЛЕНО: теперь принимает null и является опциональным
  travelerId: z.string().min(1, "Traveler ID is required"),
  holdTime: z.number().min(1).max(30).default(15).optional(), // holdTime тоже сделан опциональным, как в service
});

// Экспорт всех схем
export default {
  flightOffersSearchValidation,
  seatReservationValidation
};
