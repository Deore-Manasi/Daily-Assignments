import { createSlice } from "@reduxjs/toolkit";
const initialState = { value: 0 };

const counterSlice = createSlice({
  name: "counter",
  initialState,
  reducers: {
    addme: (state) => {
      state.value += 1;
    },
    subme: (state) => {
      state.value -= 1;
    },
  },
});

export const { addme, subme } = counterSlice.actions;

// export const getCount = (state) => state.counter.value;

export default counterSlice.reducer;
