import { createSlice, type PayloadAction } from "@reduxjs/toolkit/react";
import type { CartItem } from "./types";

const CART_STORAGE_KEY = "travel_cart";

const loadFromStorage = (): CartItem[] => {
  try {
    const data = localStorage.getItem(CART_STORAGE_KEY);
    return data ? JSON.parse(data) : [];
  } catch {
    return [];
  }
};

const saveToStorage = (items: CartItem[]) => {
  try {
    localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(items));
  } catch {}
};

const initialState: CartItem[] = loadFromStorage();

const cartSlice = createSlice({
  name: "cart",
  initialState,
  reducers: {
    addToCart: (state, action: PayloadAction<CartItem>) => {
      const exists = state.some(
        (item) =>
          item.id === action.payload.id && item.type === action.payload.type
      );
      if (!exists) {
        state.push(action.payload);
        saveToStorage(state);
      }
    },
    removeFromCart: (state, action: PayloadAction<string>) => {
      const filtered = state.filter((item) => item.id !== action.payload);
      saveToStorage(filtered);
      return filtered;
    },
    clearCart: () => {
      saveToStorage([]);
      return [];
    },
  },
});

export const { addToCart, removeFromCart, clearCart } = cartSlice.actions;
export default cartSlice.reducer;
