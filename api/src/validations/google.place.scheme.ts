import z from "zod";

const hotelPhotoValidation = z.object({
  hotelName: z.string().min(1, "Hotel name is required"),
  cityName: z.string().min(1, "City name is required"),
});

export { hotelPhotoValidation };
