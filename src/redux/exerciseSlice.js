import { createSlice } from "@reduxjs/toolkit";

const exerciseSlice = createSlice({
  name: "exercise",
  initialState: { repetitions: 0 },
  reducers: {
    increment: (state) => { state.repetitions += 1; },
    decrement: (state) => {
      if (state.repetitions > 0) state.repetitions -= 1;
    },
    reset: (state) => { state.repetitions = 0; }
  }
});

export const { increment, decrement, reset } = exerciseSlice.actions;
export default exerciseSlice.reducer;
