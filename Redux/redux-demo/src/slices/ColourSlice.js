import { createSlice } from "@reduxjs/toolkit";
const initialState = { color: "rgb(255,255,255)" };

const colorSlice = createSlice({
  name: "colour",
  initialState,
  reducers: {
    changeColor: (state, action) => {
      state.color = action.payload;
    },
  },
});

export const { changeColor } = colorSlice.actions;

export default colorSlice.reducer;
