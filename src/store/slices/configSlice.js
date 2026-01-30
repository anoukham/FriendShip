import { createSlice } from "@reduxjs/toolkit";

const initialState = {
    isOpenModalFindJobDetail: false,
    isOpenModalBlogDetail: false,
    isOpenModalEditProfile: false,
    selectedNewsId: null,
};

const conFigSlice = createSlice({
    name: "conFig",
    initialState,
    reducers: {
         /* ===== FindJob ===== */
        setOpenModalFindJobDetail: (state) => {
            state.isOpenModalFindJobDetail = true;
        },

        setCloseModalFindJobDetail: (state) => {
            state.isOpenModalFindJobDetail = false;
        },

         /* ===== Blog ===== */
        setOpenModalBlogDetail: (state) => {
            state.isOpenModalBlogDetail = true;
        },

        setCloseModalBlogDetail: (state) => {
            state.isOpenModalBlogDetail = false;
        },

        setSelectedNewsId: (state, action) => {
            state.selectedNewsId = action.payload;
        },

        clearSelectedNewsId: (state) => {
            state.selectedNewsId = null;
        },

         /* ===== Blog ===== */
        setOpenModalEditProfile: (state) => {
            state.isOpenModalEditProfile = true;
        },

        setCloseModalEditProfile: (state) => {
            state.isOpenModalEditProfile = false;
        },
    }
})

export const {
    setOpenModalFindJobDetail,
    setCloseModalFindJobDetail,
    setOpenModalBlogDetail,
    setCloseModalBlogDetail,
    setSelectedNewsId,
    clearSelectedNewsId,
    setOpenModalEditProfile,
    setCloseModalEditProfile
} = conFigSlice.actions;

export default conFigSlice.reducer;