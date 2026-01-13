import { createSlice } from "@reduxjs/toolkit";

/**
 * Auth Slice
 * IMPORTANT: This slice is for UI state ONLY
 * DO NOT store tokens here - use NextAuth session instead
 *
 * Use useSession() from next-auth/react as the source of truth for:
 * - Authentication status (logged in / logged out)
 * - Access token (session.user.accessToken)
 * - User info (session.user.email, etc.)
 */
const initialState = {
    // UI States
    isLoading: false,
    showLoginModal: false,
    showRegisterModal: false,

    // Extended user profile data (beyond what's in session)
    userProfile: null,

    // Error handling
    error: null,
};

const authSlice = createSlice({
    name: "auth",
    initialState,
    reducers: {
        // Loading state
        setLoading: (state, action) => {
            state.isLoading = action.payload;
        },

        // Modal controls
        openLoginModal: (state) => {
            state.showLoginModal = true;
            state.showRegisterModal = false;
        },
        closeLoginModal: (state) => {
            state.showLoginModal = false;
        },
        openRegisterModal: (state) => {
            state.showRegisterModal = true;
            state.showLoginModal = false;
        },
        closeRegisterModal: (state) => {
            state.showRegisterModal = false;
        },

        // Extended profile data (fetched separately from session)
        setUserProfile: (state, action) => {
            state.userProfile = action.payload;
        },
        clearUserProfile: (state) => {
            state.userProfile = null;
        },

        // Error handling
        setError: (state, action) => {
            state.error = action.payload;
        },
        clearError: (state) => {
            state.error = null;
        },

        // Reset entire state (on logout)
        resetAuthState: () => initialState,
    },
});

export const {
    setLoading,
    openLoginModal,
    closeLoginModal,
    openRegisterModal,
    closeRegisterModal,
    setUserProfile,
    clearUserProfile,
    setError,
    clearError,
    resetAuthState,
} = authSlice.actions;

export default authSlice.reducer;
