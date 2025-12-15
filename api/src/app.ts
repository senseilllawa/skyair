import express from "express";
import cors from "cors";
import dotenv from "dotenv";

dotenv.config();

import { createAmadeusRoutes } from "./routes/amadeus.routes";
import { createFlightRoutes } from "./routes/flight.routes";
import { createHotelRoutes } from "./routes/hotel.routes";
import { errorHadler } from "./middleware/error.middleware";
import { createGeoRoutes } from "./routes/geo.routes";
import { createUnsplashRoutes } from "./routes/unsplash.routes";
import { createGooglePlacesRoutes } from "./routes/google.places.routes";
import { createAuthRoutes } from "./routes/auth.routes";
import cookieParser from "cookie-parser";

export const app = express();

app.use(
  cors({
    origin: process.env.FRONTEND_URL,
    credentials: true,
  })
);

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());

app.use("/amadeus", createAmadeusRoutes());
app.use("/flight", createFlightRoutes());
app.use("/hotel", createHotelRoutes());
app.use("/geo", createGeoRoutes());
app.use("/unsplash", createUnsplashRoutes());
app.use("/google-places", createGooglePlacesRoutes());
app.use("/authentication", createAuthRoutes());

app.use(errorHadler);

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`server running on http://localhost:${PORT}`);
});
