import { configureStore } from "@reduxjs/toolkit";
import authReducer from "../features/authSlice";
import productReducer from "../features/productSlice";
import todoReducer from "../features/todoSlice";

export const store = configureStore({
  reducer: {
    auth: authReducer,
    products: productReducer,
    todos: todoReducer,
  },
});
