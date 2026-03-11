"use client";

import { Provider } from "react-redux";
import { store } from "./store";

/**
 * Redux Provider Wrapper
 * Wraps children with Redux store provider
 */
export function ReduxProvider({ children }) {
    return <Provider store={store}>{children}</Provider>;
}
