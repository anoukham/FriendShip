"use client";

import { useQuery } from "@tanstack/react-query";
import { useSession } from "next-auth/react";
import axiosPrivate from "@/lib/axios.private";

/**
 * @returns {Object} Query result with data, isLoading, error, etc.
 */
export function useUserProfile() {
    const { data: session, status } = useSession();
    console.log('useUserProfile',session,  status === "authenticated" && !!session?.user?.accessToken,)
   
    return useQuery({
        // Unique key for this query
        queryKey: ["userProfile"],

        // Fetch function using authenticated axios
        queryFn: async () => {
            const response = await axiosPrivate.get("/cs/user/profile");
            return response.data;
        },
        enabled: status === "authenticated" && !!session?.user?.accessToken,
        // placeholderData: (previousData) => previousData,
        staleTime: 5 * 60 * 1000,
        // retry: (failureCount, error) => {
        //     if (error?.response?.status === 401 || error?.response?.status === 403) {
        //         return false;
        //     }
        //     // Retry up to 2 times for other errors
        //     return failureCount < 2;
        // },
    });
}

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
