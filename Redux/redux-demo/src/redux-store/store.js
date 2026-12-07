import { configureStore } from "@reduxjs/toolkit";
import counterReducer from "../slices/Demoslice";
import colorReducer from "../slices/ColourSlice";
import userReducer from "../slices/UserSlice";

export const store = configureStore({
  reducer: {
    counter: counterReducer,
    colour: colorReducer,
    users: userReducer,
  },
});
