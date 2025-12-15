import { z } from "zod";

const dateRangeSchema = z.object({
  checkInDate: z.preprocess(
    (val) => (typeof val === "string" ? new Date(val) : val),
    z.date({ required_error: "Check in date is required" })
  ),
  checkOutDate: z
    .preprocess(
      (val) => (typeof val === "string" ? new Date(val) : val),
      z.date()
    )
    .refine((val) => val === undefined || !isNaN(val.getTime()), {
      message: "Invalid check out date",
    }),
});

const guestSchema = z.object({
  adults: z.preprocess(
    (val) => Number(val),
    z.number().min(1, { message: "At least one adult is required" })
  ),
  roomQuantity: z.preprocess(
    (val) => (val === undefined ? undefined : Number(val)),
    z.number().min(1)
  ),
});

const locationRadiusSchema = z.object({
  radius: z.preprocess(
    (val) => Number(val),
    z.number().min(1, { message: "Radius is required" }).max(100).optional()
  ),
  radiusUnit: z.enum(["KM", "MILE"]).optional(),
});

const hotelOffersSearchValidation = z
  .object({
    cityCode: z.string().min(1, "City code is required"),
    cityName: z.string().min(1, "City name is required"),
  })
  .merge(locationRadiusSchema)
  .merge(dateRangeSchema)
  .merge(guestSchema);

const hotelOffersByIdsValidation = z
  .object({
    hotelIds: z.string().min(1),
  })
  .merge(dateRangeSchema)
  .merge(guestSchema);

export { hotelOffersSearchValidation, hotelOffersByIdsValidation };
