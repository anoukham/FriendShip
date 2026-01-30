import { createSlice } from "@reduxjs/toolkit";

const initialState = {}

const cvReducer = createSlice({
  name: "cv",
  initialState,
  reducers: {
    setDataCV: (state, action) => {
      state = {...action.payload};
      return state;
    },
}
});

export const { setDataCV } = cvReducer.actions;
export default cvReducer.reducer;