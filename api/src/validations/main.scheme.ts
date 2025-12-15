import z from "zod";

const offerIdValidation = z.object({
  offerId: z.string().min(1, "Offer id name is required!"),
});

export { offerIdValidation };
