import axios from "axios";
import config from "./config";

/**
 * Public Axios Instance
 * Used for unauthenticated requests (login, register, public data)
 */
const axiosPublic = axios.create({
    baseURL: `${config.baseUrl}api`,
    headers: {
        "Content-Type": "application/json",
    },
    timeout: 30000, // 30 seconds
});

// Request interceptor for logging (optional)
axiosPublic.interceptors.request.use(
    (config) => {

        // Get language from localStorage
        const lang = typeof window !== 'undefined'
            ? localStorage.getItem('lang') || 'en'
            : 'en';


        // Attach language header
        config.headers.lang = lang;
        // You can add request logging here in development
        if (process.env.NODE_ENV === "development") {
            console.log(`[Public API] ${config.method?.toUpperCase()} ${config.url}`);
        }
        return config;
    },
    (error) => {
        return Promise.reject(error);
    }
);

// Response interceptor for error handling
axiosPublic.interceptors.response.use(
    (response) => response,
    (error) => {
        // Extract meaningful error message
        const message =
            error.response?.data?.message ||
            error.response?.data?.error ||
            error.message ||
            "An error occurred";

        // console.error("[Public API Error]", message);

        return Promise.reject(error);
    }
);

export default axiosPublic;
