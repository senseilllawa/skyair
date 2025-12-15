import { configureStore } from "@reduxjs/toolkit";
import { setupListeners } from "@reduxjs/toolkit/query";
import { amadeusApi } from "@/app/api/amadeusApi";
import { flightApi } from "@/features/flight-search/flight-search.api";
import { hotelApi } from "../features/hotel-search/hotel-search.api";
import { geoApi } from "../features/geo/geo.api";
import flightSearchReducer from "@/features/flight-search/flight-search.slice";
import hotelSearchReducer from "@/features/hotel-search/hotel-search.slice";
import authReducer from "@/features/auth/auth.slice";
import { authApi } from "@/features/auth/auth.api";
import cartReducer from "@/features/cart/cart.slice";

export const store = configureStore({
  reducer: {
    flightSearch: flightSearchReducer,
    hotelSearch: hotelSearchReducer,
    auth: authReducer,
    cart: cartReducer,
    [amadeusApi.reducerPath]: amadeusApi.reducer,
    [flightApi.reducerPath]: flightApi.reducer,
    [hotelApi.reducerPath]: hotelApi.reducer,
    [geoApi.reducerPath]: geoApi.reducer,
    [authApi.reducerPath]: authApi.reducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware()
      .concat(amadeusApi.middleware)
      .concat(flightApi.middleware)
      .concat(hotelApi.middleware)
      .concat(geoApi.middleware)
      .concat(authApi.middleware),
});

setupListeners(store.dispatch);

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
