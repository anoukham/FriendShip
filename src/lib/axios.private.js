import axios from "axios";
import { getSession, signOut } from "next-auth/react";

/**
 * Private Axios Instance
 * Used for authenticated requests - automatically attaches Bearer token
 */
const axiosPrivate = axios.create({
    baseURL: process.env.PUBLIC_API_URL,
    headers: {
        "Content-Type": "application/json",
    },
    timeout: 30000, // 30 seconds
});

/**
 * Request Interceptor
 * Attaches Authorization header from NextAuth session
 */
axiosPrivate.interceptors.request.use(
    async (config) => {
        // Get session from NextAuth
        const session = await getSession();

        // Attach Bearer token if session exists
        if (session?.user?.accessToken) {
            config.headers.Authorization = `Bearer ${session.user.accessToken}`;
        }

        // Development logging
        if (process.env.NODE_ENV === "development") {
            console.log(
                `[Private API] ${config.method?.toUpperCase()} ${config.url}`,
                session ? "(authenticated)" : "(no session)"
            );
        }

        return config;
    },
    (error) => {
        return Promise.reject(error);
    }
);

/**
 * Response Interceptor
 * Handles 401 errors by triggering signOut
 */
axiosPrivate.interceptors.response.use(
    (response) => response,
    async (error) => {
        const originalRequest = error.config;

        // Handle 401 Unauthorized
        if (error.response?.status === 401 && !originalRequest._retry) {
            originalRequest._retry = true;

            // Log out user and redirect to login
            console.warn("[Private API] 401 Unauthorized - Signing out user");

            // Only sign out on client side
            if (typeof window !== "undefined") {
                await signOut({ callbackUrl: "/login" });
            }

            return Promise.reject(error);
        }

        // Handle other errors
        const message =
            error.response?.data?.message ||
            error.response?.data?.error ||
            error.message ||
            "An error occurred";

        console.error("[Private API Error]", message);

        return Promise.reject(error);
    }
);

export default axiosPrivate;
