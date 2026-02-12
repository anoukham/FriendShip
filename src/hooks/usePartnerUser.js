"use client";

import { useInfiniteQuery, useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useSession } from "next-auth/react";
import axiosPrivate from "@/lib/axios.private";


export function useUserPartnerProfile() {
    const { data: session, status } = useSession();
    // console.log('session', session)
    const accessToken = session?.user?.accessToken;

    return useQuery({
        // Unique key for this query
        queryKey: ["userPartnerProfile", accessToken],

        // Fetch function using authenticated axios
        queryFn: async () => {
            const response = await axiosPrivate.get("/cs/partner/profile");
            return response.data;
        },
        enabled: status === "authenticated" && !!accessToken,
        placeholderData: (previousData) => previousData,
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