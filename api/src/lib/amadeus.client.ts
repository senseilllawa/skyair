// MyAir1/api/src/lib/amadeus.client.js

import { getAmadeusAccessToken } from "../services/amadeus.service";
import axios from "axios";

export const amadeusClient = axios.create({
  baseURL: "https://api.amadeus.com",
});

let interceptorsRegistered = false;

if (!interceptorsRegistered) {
  amadeusClient.interceptors.request.use(async (config) => {
    try {
      const token = await getAmadeusAccessToken();
      config.headers.Authorization = `Bearer ${token}`;
      if (process.env.NODE_ENV === "development") {
        console.log("Amadeus interceptor set. URL:", config.url);
      }
    } catch (error) {
      console.error(
        "❌ Interceptor: Failed to get Amadeus Access Token:",
        error
      );
      return Promise.reject(error);
    }
    return config;
  });

  interceptorsRegistered = true;
}
