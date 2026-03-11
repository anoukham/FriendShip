import { createSlice } from "@reduxjs/toolkit";

const initialState = {
    isOpenModalFindJobDetail: false,
    isOpenModalBlogDetail: false,
    isOpenModalEditProfile: false,
    isOpenModalViewCV: false,
    isOpenModalEditCV: false,
    isOpenModalEditCVEducation: false,
    isOpenModalEditCVSkill: false,
    isOpenModalEditCVExperience: false,
    isOpenModaleKYC: false,
 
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

        setOpenModaleKYC: (state) => {
            state.isOpenModaleKYC = true;
        },

        setCloseModaleKYC: (state) => {
            state.isOpenModaleKYC = false;
        },

         /* ===== CV ===== */
        setOpenModalViewCV: (state) => {
            state.isOpenModalViewCV = true;
        },

        setCloseModalViewCV: (state) => {
            state.isOpenModalViewCV = false;
        },

        setOpenModalEditCV: (state) => {
            state.isOpenModalEditCV = true;
        },

        setCloseModalEditCV: (state) => {
            state.isOpenModalEditCV = false;
        },

        setOpenModalEditCVEducation: (state) => {
            state.isOpenModalEditCVEducation = true;
        },

        setCloseModalEditCVEducation: (state) => {
            state.isOpenModalEditCVEducation = false;
        },

        setOpenModalEditCVSkill: (state) => {
            state.isOpenModalEditCVSkill = true;
        },

        setCloseModalEditCVSkill: (state) => {
            state.isOpenModalEditCVSkill = false;
        },

        setOpenModalEditCVExperience: (state) => {
            state.isOpenModalEditCVExperience = true;
        },

        setCloseModalEditCVExperience: (state) => {
            state.isOpenModalEditCVExperience = false;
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
    setCloseModalCreateCV,
    setOpenModalEditCV,
    setCloseModalEditCV,
    setOpenModalEditCVEducation,
    setCloseModalEditCVEducation,
    setOpenModalEditCVSkill,
    setCloseModalEditCVSkill,
    setOpenModalEditCVExperience,
    setCloseModalEditCVExperience,
    setOpenModaleKYC,
    setCloseModaleKYC,
} = conFigSlice.actions;

export default conFigSlice.reducer;