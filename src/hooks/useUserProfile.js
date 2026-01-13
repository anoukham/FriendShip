"use client";

import { useQuery } from "@tanstack/react-query";
import { useSession } from "next-auth/react";
import axiosPrivate from "@/lib/axios.private";

/**
 * Custom hook to fetch user profile
 * Demonstrates TanStack Query with authenticated axios requests
 *
 * @returns {Object} Query result with data, isLoading, error, etc.
 */
export function useUserProfile() {
    const { data: session, status } = useSession();

    return useQuery({
        // Unique key for this query
        queryKey: ["userProfile"],

        // Fetch function using authenticated axios
        queryFn: async () => {
            const response = await axiosPrivate.get("/user/profile");
            return response.data;
        },

        // Only fetch when user is authenticated
        enabled: status === "authenticated" && !!session?.user?.accessToken,

        // Keep previous data while refetching
        placeholderData: (previousData) => previousData,

        // Custom stale time for this query (5 minutes)
        staleTime: 5 * 60 * 1000,

        // Retry configuration
        retry: (failureCount, error) => {
            // Don't retry on 401/403 errors
            if (error?.response?.status === 401 || error?.response?.status === 403) {
                return false;
            }
            // Retry up to 2 times for other errors
            return failureCount < 2;
        },
    });
}

/**
 * Alternative hook example: Fetch user by ID
 * Demonstrates parameterized queries
 */
export function useUserById(userId) {
    const { status } = useSession();

    return useQuery({
        queryKey: ["user", userId],
        queryFn: async () => {
            const response = await axiosPrivate.get(`/users/${userId}`);
            return response.data;
        },
        enabled: status === "authenticated" && !!userId,
    });
}
