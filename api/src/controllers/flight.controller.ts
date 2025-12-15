import { getFlightOffers } from "../services/flight.service";
import { flightOffersSearchValidation } from "../validations/flight.scheme";
import { Response, Request } from "express";
import asyncHandler from "express-async-handler";

const fetchFlightOffers = asyncHandler(async (req: Request, res: Response) => {
  const validationValues = flightOffersSearchValidation.parse(req.query);
  const flightsOffers = await getFlightOffers(validationValues);
  res.json(flightsOffers);
});

// const getSeatMap = asyncHandler(async (req: Request, res: Response) => {
//   const { flightId } = req.params;

//   if (!flightId) {
//     throw new AppError("Flight ID is required", 400);
//   }

//   const seatMap = await getSeatMapService(flightId);
//   res.json(seatMap);
// });

// const reserveSeat = asyncHandler(async (req: Request, res: Response) => {
//   const { flightId } = req.params;
//   const validationValues = seatReservationValidation.parse(req.body);

//   if (!flightId) {
//     throw new AppError("Flight ID is required", 400);
//   }

//   const reservation = await reserveSeatService({
//     flightId,
//     ...validationValues,
//   });

//   res.json({
//     success: true,
//     reservationId: reservation.id,
//     expiresAt: reservation.expiresAt,
//   });
// });

export { fetchFlightOffers };
