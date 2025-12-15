import { amadeusClient } from "../lib/amadeus.client.js";
import { AppError } from "../lib/app-error.class.js";
import { flightOffersSearchValidation } from "../validations/flight.scheme.js";
import { z } from "zod";
import { redisClient } from "@src/lib/redis.js";
import { RawFlightSearchResponse } from "@src/types/flight.type.js";
import { normalizeRawToFlightDtos } from "@src/mappers/normalize-flight.js";

const AMADEUS_FLIGHT_URL = "/v2/shopping/flight-offers";
const AMADEUS_SEATMAP_URL = "/v2/shopping/seatmaps";
const AMADEUS_RESERVATION_URL = "/v1/booking/flight-orders";

export const getFlightOffers = async ({
  originLocationCode,
  destinationLocationCode,
  departureDate,
  returnDate,
  adults,
  children,
  travelClass,
  infants,
  currencyCode,
  max,
}: z.infer<typeof flightOffersSearchValidation>) => {
  const formattedDepartureDate = departureDate.toISOString().split("T")[0];
  const formattedReturnDate = returnDate?.toISOString().split("T")[0];

  const params: Record<string, any> = {
    originLocationCode,
    destinationLocationCode,
    departureDate: formattedDepartureDate,
    adults,
    children,
    infants,
    travelClass,
    currencyCode,
    max,
  };

  if (formattedReturnDate) {
    params.returnDate = formattedReturnDate;
  }

  const cacheKey = `flight_offers:${JSON.stringify(params)}`;
  const cached = await redisClient.get(cacheKey).catch(() => null);
  if (cached) return JSON.parse(cached);

  const response = await amadeusClient
    .get<RawFlightSearchResponse>(AMADEUS_FLIGHT_URL, { params })
    .catch((error) => {
      const err = error.response?.data?.errors?.[0]?.detail;
      const status = error.response?.status || 500;
      throw new AppError(err || "Failed to fetch flight offers", status);
    });

  if (!response?.data) {
    throw new AppError("No flight offers found", 404);
  }

  const normalizeFlight = normalizeRawToFlightDtos(response.data.data);

  redisClient
    .setEx(cacheKey, 3600, JSON.stringify(normalizeFlight))
    .catch(() => null);

  for (const offer of normalizeFlight) {
    if (offer.id) {
      redisClient
        .setEx(`flight_offer_by_id:${offer.id}`, 3600, JSON.stringify(offer))
        .catch(() => null);
    }
  }

  return normalizeFlight;
};

// export const getSeatMap = async (flightId: string): Promise<FlightSeatMap> => {
//   try {
//     const cachedFlightOfferString = await redisClient.get(
//       `flight_offer_by_id:${flightId}`
//     );

//     let flightOfferToRequest: any;

//     if (cachedFlightOfferString) {
//       flightOfferToRequest = JSON.parse(cachedFlightOfferString);
//       console.log(`Полное предложение рейса ${flightId} НАЙДЕНО в кэше Redis.`);
//     } else {
//       throw new AppError(
//         `Предложение рейса ${flightId} не найдено в кэше. Пожалуйста, выполните поиск рейсов снова.`,
//         404
//       );
//     }

//     console.log(
//       "flightOfferToRequest (перед отправкой в Amadeus Seatmap):",
//       JSON.stringify(flightOfferToRequest, null, 2)
//     );

//     const requestBody = {
//       data: {
//         type: "flight-offers",
//         flightOffers: [flightOfferToRequest],
//       },
//     };

//     console.log(
//       "Отправка запроса на Amadeus Seatmap с телом:",
//       JSON.stringify(requestBody, null, 2)
//     );

//     const response = await amadeusClient.post(
//       AMADEUS_SEATMAP_URL,
//       requestBody,
//       {
//         headers: {
//           "Content-Type": "application/json",
//         },
//       }
//     );

//     console.log(
//       "Response from Amadeus (Seatmap):",
//       JSON.stringify(response.data, null, 2)
//     );

//     if (
//       !response.data ||
//       !response.data.data ||
//       response.data.data.length === 0
//     ) {
//       throw new AppError("Схема мест недоступна для этого рейса.", 404);
//     }

//     try {
//       await redisClient.setEx(
//         `seatmap:${flightId}`,
//         3600,
//         JSON.stringify(response.data.data[0])
//       );
//       console.log(`Схема мест для ${flightId} закэширована в Redis.`);
//     } catch (redisError) {
//       console.error("Ошибка SETEX в Redis (схема мест):", redisError);
//     }

//     return normalizeSeatMap(response.data.data[0]);
//   } catch (error: any) {
//     console.error(
//       "Ошибка получения схемы мест:",
//       error.response?.data || error.message
//     );
//     if (error.response?.data?.errors) {
//       if (
//         error.response.status === 404 &&
//         error.response.data.errors[0].code === 38196
//       ) {
//         throw new AppError("Схема мест недоступна для этого рейса.", 404);
//       }
//       throw new AppError(
//         error.response.data.errors[0].detail || "Ошибка Amadeus API",
//         error.response.status || 500
//       );
//     }
//     throw new AppError("Не удалось получить схему мест", 500);
//   }
// };

// export const reserveSeat = async (payload: {
//   flightId: string;
//   seatNumber?: string | null;
// }): Promise<SeatReservation> => {
//   try {
//     const cachedFlightOfferString = await redisClient.get(
//       `flight_offer_by_id:${payload.flightId}`
//     );

//     let flightOfferToReserve: any;

//     if (cachedFlightOfferString) {
//       flightOfferToReserve = JSON.parse(cachedFlightOfferString);
//       console.log(
//         `Полное предложение рейса ${payload.flightId} НАЙДЕНО в кэше Redis для бронирования.`
//       );
//     } else {
//       throw new AppError(
//         `Предложение рейса ${payload.flightId} не найдено в кэше для бронирования.`,
//         404
//       );
//     }

//     const reservationRequestBody = {
//       data: {
//         type: "flight-order",
//         flightOffers: [flightOfferToReserve],
//         travelers: [
//           {
//             id: "1",
//             dateOfBirth: "1990-01-01",
//             name: {
//               firstName: "JOHN",
//               lastName: "DOE",
//             },
//             contact: {
//               emailAddress: "john.doe@example.com",
//               phones: [
//                 {
//                   deviceType: "MOBILE",
//                   countryCode: "33",
//                   number: "623456789",
//                 },
//               ],
//             },
//             documents: [
//               {
//                 documentType: "PASSPORT",
//                 birthPlace: "Madrid",
//                 issuanceLocation: "Madrid",
//                 issuanceDate: "2018-04-20",
//                 number: "00000000",
//                 expiryDate: "2028-04-20",
//                 issuanceCountry: "ES",
//                 validityCountry: "ES",
//                 nationality: "ES",
//                 holder: true,
//               },
//             ],
//           },
//         ],
//       },
//     };

//     console.log(
//       "Отправка запроса на Amadeus Reservation с телом:",
//       JSON.stringify(reservationRequestBody, null, 2)
//     );

//     const response = await amadeusClient.post(
//       AMADEUS_RESERVATION_URL,
//       reservationRequestBody,
//       {
//         headers: {
//           "Content-Type": "application/json",
//         },
//       }
//     );

//     if (!response.data) {
//       throw new AppError("Ошибка бронирования места", 400);
//     }

//     return {
//       id: response.data.data.id,
//       expiresAt: new Date(Date.now() + 15 * 60 * 1000).toISOString(),
//       seatNumber: payload.seatNumber || null,
//       flightId: payload.flightId,
//     };
//   } catch (error: any) {
//     console.error(
//       "Ошибка бронирования места:",
//       error.response?.data || error.message
//     );
//     if (error.response?.data?.errors) {
//       throw new AppError(
//         error.response.data.errors[0].detail || "Ошибка Amadeus API",
//         error.response.status || 500
//       );
//     }
//     throw new AppError("Ошибка бронирования места", 500);
//   }
// };

// const normalizeSeatMap = (data: any): FlightSeatMap => {
//   return {
//     flightId: data.flightOfferId || data.id || "unknown",
//     decks: data.decks || [],
//   };
// };
