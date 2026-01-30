import { configureStore } from "@reduxjs/toolkit";
import configSlice from "./slices/configSlice";
import newsCategoriesReducer from "./slices/blogSlice";
import findJobReducer from "./slices/configSlice";
import profileReducer from "./slices/profileSlice";
import addressReducer from "./slices/addressSlice";



/**
 * Redux Store Configuration
 * Add reducers here as needed
 */
export const store = configureStore({
    reducer: {
        // Add other slices here as needed
        config: configSlice,
        blog: newsCategoriesReducer,
        findJob: findJobReducer,
        profile: profileReducer,
        address: addressReducer,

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
