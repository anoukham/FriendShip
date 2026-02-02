import { createSlice } from "@reduxjs/toolkit";

const initialState = {
    isOpenModalFindJobDetail: false,
    isOpenModalBlogDetail: false,
    isOpenModalEditProfile: false,
 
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

         /* ===== PROFILE ===== */
        setOpenModalEditProfile: (state) => {
            state.isOpenModalEditProfile = true;
        },

        setCloseModalEditProfile: (state) => {
            state.isOpenModalEditProfile = false;
        },

         /* ===== CV ===== */
        setOpenModalViewCV: (state) => {
            state.isOpenModalViewCV = true;
        },

        setCloseModalViewCV: (state) => {
            state.isOpenModalViewCV = false;
        },

        setOpenModalCreateCV: (state) => {
            state.isOpenModalCreateCV = true;
        },

        setCloseModalCreateCV: (state) => {
            state.isOpenModalCreateCV = false;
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
    setCloseModalEditProfile,
    setOpenModalViewCV,
    setCloseModalViewCV,
    setOpenModalCreateCV,
    setCloseModalCreateCV
} = conFigSlice.actions;

export default conFigSlice.reducer;