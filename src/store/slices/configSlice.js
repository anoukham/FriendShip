import { createSlice } from "@reduxjs/toolkit";

const initialState = {
    isOpenModalFindJobDetail: false,
 
};

const conFigSlice = createSlice({
    name: "conFig",
    initialState,
    reducers: {
        
        setOpenModalFindJobDetail: (state) => {
            state.isOpenModalFindJobDetail = true;
        },

        setCloseModalFindJobDetail: (state) => {
            state.isOpenModalFindJobDetail = false;
        },
    }
})

export const {
    setOpenModalFindJobDetail,
    setCloseModalFindJobDetail
} = conFigSlice.actions;

export default conFigSlice.reducer;