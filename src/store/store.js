import { configureStore } from "@reduxjs/toolkit";
import findJobReducer from "./slices/configSlice";

/**
 * Redux Store Configuration
 * Add reducers here as needed
 */
export const store = configureStore({
    reducer: {
        // Add other slices here as needed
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
