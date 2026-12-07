import { configureStore } from "@reduxjs/toolkit";
import counterReducer from "../slices/Demoslice";
import colorReducer from "../slices/ColourSlice";

export const store = configureStore({
  reducer: {
    counter: counterReducer,
    colour: colorReducer,
  },
});
