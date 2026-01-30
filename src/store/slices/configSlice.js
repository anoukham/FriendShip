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
    setOpenModalEditProfile,
    setCloseModalEditProfile
} = conFigSlice.actions;

export default conFigSlice.reducer;