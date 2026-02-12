"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useSession } from "next-auth/react";
import axiosPrivate from "@/lib/axios.private";

/**
 * @returns {Object} Query result with data, isLoading, error, etc.
 */
export function useUserProfile() {
    const { data: session, status } = useSession();
    // console.log('session', session)
    const accessToken = session?.user?.accessToken;

    return useQuery({
        // Unique key for this query
        queryKey: ["userProfile", accessToken],

        // Fetch function using authenticated axios
        queryFn: async () => {
            const response = await axiosPrivate.get("/cs/labor/profile");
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



export function useUpdateProfile() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({ data }) => {
      console.log("🟡 PUT DATA:", data);

      try {
        const response = await axiosPrivate.put(`/cs/labor/profile`, data);

        console.log("🟢 PUT RESPONSE:", response.data);
        return response.data;
      } catch (error) {
        console.log("🔴 PUT ERROR FULL:", error);
        console.log("🔴 STATUS:", error?.response?.status);
        console.log("🔴 ERROR DATA:", error?.response?.data);
        console.log("🔴 ERROR MESSAGE:", error?.message);

        throw error; 
      }
    },

    onSuccess: () => {
      queryClient.invalidateQueries(["userProfile"]);
    },

    onError: (error) => {
      console.log("❌ onError:", error?.response?.data);
    },
  });
}