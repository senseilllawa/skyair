import type { FlightSearchFormData } from "@/shared/validations/flight.scheme";
import { createSlice, type PayloadAction } from "@reduxjs/toolkit/react";

export interface FlightSearchState {
  value: FlightSearchFormData;
}

const initialState: FlightSearchState = {
  value: {
    from: { name: "", iataCode: "" },
    to: { name: "", iataCode: "" },
    departureDate: new Date().toISOString().split("T")[0],
    returnDate: new Date(Date.now() + 86400000).toISOString().split("T")[0],
    passengers: { adults: 1, children: 0, infants: 0 },
    travelClass: "economy",
    tripType: "roundtrip",
  },
};

export const flightSearchSlice = createSlice({
  name: "flightSearch",
  initialState,
  reducers: {
    setFlightSearch(state, action: PayloadAction<FlightSearchFormData>) {
      state.value = action.payload;
    },
    updateFlightSearch(
      state,
      action: PayloadAction<Partial<FlightSearchFormData>>
    ) {
      state.value = { ...state.value, ...action.payload };
    },
    resetFlightSearch() {
      return initialState;
    },
  },
});

export const { setFlightSearch, updateFlightSearch, resetFlightSearch } =
  flightSearchSlice.actions;

export default flightSearchSlice.reducer;
