// src/features/authSlice.js
import { createSlice } from "@reduxjs/toolkit";

const authSlice = createSlice({
  name: "auth",
  initialState: { user: null, token: null, error: null },
  reducers: {
    login: (state, action) => {
      const { username, password } = action.payload;

      // Local check (fake login)
      if (username === "kminchelle" && password === "0lelplR") {
        state.user = { username };
        state.token = "fake-jwt-token";
        state.error = null;
      } else {
        state.user = null;
        state.token = null;
        state.error = "Invalid credentials";
      }
    },
    logout: (state) => {
      state.user = null;
      state.token = null;
      state.error = null;
    },
  },
});

export const { login, logout } = authSlice.actions;
export default authSlice.reducer;
