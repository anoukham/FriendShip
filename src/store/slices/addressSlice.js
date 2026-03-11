import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  provinces: [],
 
}


const addressReducer = createSlice({
  name: "address",
  initialState,
  reducers: {
    setDataProvinces: (state, action) => {
      state.provinces = [...action.payload];
      return state;
    },

}
});

export const { setDataProvinces} = addressReducer.actions;
export default addressReducer.reducer;