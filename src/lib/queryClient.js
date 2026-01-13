import { QueryClient } from "@tanstack/react-query";

/**
 * Create QueryClient with default options
 * Configure caching, retries, and stale time here
 */
export function createQueryClient() {
    return new QueryClient({
        defaultOptions: {
            queries: {
                // Data considered fresh for 1 minute
                staleTime: 1 * 60 * 1000,

                // Cache data for 5 minutes
                gcTime: 5 * 60 * 1000,

                // Retry failed requests 1 time
                retry: 1,

                // Refetch on window focus
                refetchOnWindowFocus: false,

                // Don't refetch on mount if data is fresh
                refetchOnMount: false,
            },
            mutations: {
                // Retry mutations once on failure
                retry: 1,
            },
        },
    });
}

// Singleton instance for SSR
let browserQueryClient;

export function getQueryClient() {
    if (typeof window === "undefined") {
        // Server: always create a new QueryClient
        return createQueryClient();
    }

    // Browser: create once and reuse
    if (!browserQueryClient) {
        browserQueryClient = createQueryClient();
    }
    return browserQueryClient;
}
