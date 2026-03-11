import axios from "axios";
import { getSession, signOut } from "next-auth/react";
import config from "./config";

/**
 * Private Axios Instance
 * Automatically includes authentication token and language headers
 */
const axiosPrivate = axios.create({
    baseURL: `${config.baseUrl}api`,
    headers: {
        "Content-Type": "application/json",
    },
    timeout: 30000, // 30 seconds
});

/**
 * Request Interceptor
 * Attaches Authorization header from NextAuth session and language from localStorage
 */
axiosPrivate.interceptors.request.use(
    async (config) => {
        // Get session from NextAuth
        const session = await getSession();

        // Get language from localStorage
        const lang = typeof window !== 'undefined' 
            ? localStorage.getItem('lang') || 'en'
            : 'en';

        // Attach Bearer token if session exists
        if (session?.user?.accessToken) {
            config.headers.Authorization = `Bearer ${session.user.accessToken}`;
            config.headers.token = session.user.accessToken;
            
        }

        // Attach language header
        config.headers.lang = lang;

        // Development logging
        if (process.env.NODE_ENV === 'development') {
            console.log(
                `[Private API] ${config.method?.toUpperCase()} ${config.url}`,
                session ? "(authenticated)" : "(no session)",
                `lang: ${lang}`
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

            const session = await getSession();
            if (!session?.user?.accessToken) {
                return Promise.reject(error);
            }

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
