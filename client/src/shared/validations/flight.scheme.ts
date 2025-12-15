import { z } from "zod";

export const flightSearchSchema = z.object({
  from: z
    .object({
      name: z.string().nonempty("Select origin"),
      iataCode: z.string().nonempty("Select origin"),
    })
    .required(),
  to: z
    .object({
      name: z.string().nonempty("Select destination"),
      iataCode: z.string().nonempty("Select destination"),
    })
    .required(),
  departureDate: z.string().min(1, "Return date is required for roundtrip"),
  returnDate: z.string().optional(),
  passengers: z
    .object({
      adults: z.number().min(1).max(9),
      children: z.number().max(8),
      infants: z.number().max(4),
    })
    .refine(({ adults, infants }) => infants <= adults, {
      message: "Infants cannot exceed adults",
    }),
  travelClass: z.enum(["economy", "premium_economy", "business", "first"]),
  tripType: z.enum(["roundtrip", "oneway"]),
});

export const flightPaymentSchema = z.object({
  fullName: z.string().min(3, "Please enter a valid name."),
  email: z.string().email("Please enter a valid email."),
  cardNumber: z.string().regex(/^\d{16}$/, "Card number must be 16 digits."),
  expiry: z.string().regex(/^\d{2}\/\d{2}$/, "Expiry must be in MM/YY format."),
  cvv: z.string().regex(/^\d{3}$/, "CVV must be 3 digits."),
});

export type FlightSearchFormData = z.infer<typeof flightSearchSchema>;
export type FlightPayment = z.infer<typeof flightPaymentSchema>;
