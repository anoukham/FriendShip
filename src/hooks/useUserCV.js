"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import axiosPrivate from "@/lib/axios.private";

export function useSaveCV() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (data) => {
      console.log("test2234133");
      console.log("Sending CV data", data);
      const response = await axiosPrivate.post("/cs/labor/cv", data);
      console.log("post", response);
      return response.data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries(["savedCV"]);
    },
  });
}

export function useGetAllCV() {
  return useQuery({
    queryKey: ["getAllcv"],
    queryFn: async () => {
      const response = await axiosPrivate.get(`/cs/labor/cv`);
      return response.data;
    },
  });
}

export function useGetIDCV(id) {
  return useQuery({
    queryKey: ["getIDcv", id],
    queryFn: async () => {
      const response = await axiosPrivate.get(`/cs/labor/cv/${id}`);
      return response.data;
    },
  });
}

export function useDeleteIDCV() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (id) => {
      const response = await axiosPrivate.delete(`/cs/labor/cv/${id}`);
      return response.data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries(["getAllcv"]);
    },
  });
}

export function useUpdateIDCV() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({ id, data }) => {
      console.log("🟡 PUT ID:", id);
      console.log("🟡 PUT DATA:", data);

      try {
        const response = await axiosPrivate.put(`/cs/labor/cv/${id}`, data);

        console.log("🟢 PUT RESPONSE:", response.data);
        return response.data;
      } catch (error) {
        console.log("🔴 PUT ERROR FULL:", error);
        console.log("🔴 STATUS:", error?.response?.status);
        console.log("🔴 ERROR DATA:", error?.response?.data);
        console.log("🔴 ERROR MESSAGE:", error?.message);

        throw error; // ต้อง throw ไม่งั้น react-query จะคิดว่าสำเร็จ
      }
    },

    onSuccess: () => {
      queryClient.invalidateQueries(["getAllcv"]);
    },

    onError: (error) => {
      console.log("❌ onError:", error?.response?.data);
    },
  });
}
