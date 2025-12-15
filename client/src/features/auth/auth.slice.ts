import type { User } from "@/shared/types/user.type";
import { createSlice, type PayloadAction } from "@reduxjs/toolkit/react";

interface AuthState {
  value: User | null;
}

const initialState: AuthState = {
  value: null,
};

export const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    setUser(state, action: PayloadAction<User>) {
      state.value = action.payload;
    },
    clearUser(state) {
      state.value = null;
    },
  },
});

export const { setUser, clearUser } = authSlice.actions;

export default authSlice.reducer;
