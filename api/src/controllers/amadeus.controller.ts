import { getAmadeusAccessToken } from "../services/amadeus.service";
import { Response, Request } from "express";
import asyncHandler from "express-async-handler";

const amadeusAuth = asyncHandler(async (req: Request, res: Response) => {
  const token = await getAmadeusAccessToken();

  res.json(token);
});

export { amadeusAuth };
