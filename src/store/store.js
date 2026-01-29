import { configureStore } from "@reduxjs/toolkit";
import authReducer from "./slices/authSlice";
import configSlice from "./slices/configSlice";
import newsCategoriesReducer from "./slices/blogSlice";
import findJobReducer from "./slices/configSlice";

/**
 * Redux Store Configuration
 * Add reducers here as needed
 */
export const store = configureStore({
    reducer: {
        // Add other slices here as needed
        config: configSlice,
        NewsCategoriesSlice: newsCategoriesReducer,

        
        findJob: findJobReducer,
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
