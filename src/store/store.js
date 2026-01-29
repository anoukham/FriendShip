import { configureStore } from "@reduxjs/toolkit";
import authReducer from "./slices/authSlice";
import configSlice from "./slices/configSlice";
import newsCategoriesReducer from "./slices/blogSlice";

/**
 * Redux Store Configuration
 * Add reducers here as needed
 */
export const store = configureStore({
    reducer: {
        auth: authReducer,
        // Add other slices here as needed
        config: configSlice,
        NewsCategoriesSlice: newsCategoriesReducer,

        
    },
    middleware: (getDefaultMiddleware) =>
        getDefaultMiddleware({
            serializableCheck: {
                // Ignore these action types if needed
                ignoredActions: [],
            },
        }),
    devTools: process.env.NODE_ENV !== "production",
});
