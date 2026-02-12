"use client";

import { useInfiniteQuery, useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import axiosPrivate from "@/lib/axios.private";


export function useUploadeKYC() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (formData) => {
      const response = await axiosPrivate.post(
        "/cs/labor/ekyc/upload",
        formData,
        {
          headers: {
            "Content-Type": "multipart/form-data",
          },
        }
      );
      return response.data;
    },

    onSuccess: () => {
      queryClient.invalidateQueries(["kycStatus"]);
    },
  });
}


export function useGeteKYC() {
  return useQuery({
    queryKey: ["GeteKYC"],
    queryFn: async () => {
      const response = await axiosPrivate.get(`/cs/labor/ekyc/status`);
      return response.data;
    },
  });
}
