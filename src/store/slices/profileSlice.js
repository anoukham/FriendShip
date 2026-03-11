import { createSlice } from "@reduxjs/toolkit";

const initialState = {}

const profileReducer = createSlice({
  name: "profile",
  initialState,
  reducers: {
    setDataProfile: (state, action) => {
      state = {...action.payload};
      return state;
    },
}
});

export const { setDataProfile } = profileReducer.actions;
export default profileReducer.reducer;