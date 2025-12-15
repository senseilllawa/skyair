import type { HotelSearchFormData } from "@/shared/validations/hotel.scheme";
import { createSlice, type PayloadAction } from "@reduxjs/toolkit/react";

interface HotelSearchState {
  value: HotelSearchFormData;
}

const initialState: HotelSearchState = {
  value: {
    keyword: { keyword: "", iataCode: "" },
    checkInDate: new Date().toISOString().split("T")[0],
    checkOutDate: new Date(Date.now() + 86400000).toISOString().split("T")[0],
    roomQuantity: [{ adults: 1, children: 0, childrenAges: [] }],
    radius: 5,
  },
};

export const hotelSearchSlice = createSlice({
  name: "hotelSearch",
  initialState,
  reducers: {
    setHotelSearch(state, action: PayloadAction<HotelSearchFormData>) {
      state.value = action.payload;
    },
    updateHotelSearch(
      state,
      action: PayloadAction<Partial<HotelSearchFormData>>
    ) {
      state.value = { ...state.value, ...action.payload };
    },
    resetHotelSearch() {
      return initialState;
    },
  },
});

export const { setHotelSearch, updateHotelSearch, resetHotelSearch } =
  hotelSearchSlice.actions;

export default hotelSearchSlice.reducer;
