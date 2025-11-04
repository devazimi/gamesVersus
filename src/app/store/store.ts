import { configureStore } from "@reduxjs/toolkit";
import { rawgAPI } from "../../services/rawgAPI";

export const store = configureStore({
  reducer: {
    [rawgAPI.reducerPath]: rawgAPI.reducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(rawgAPI.middleware),
});

