"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import axiosPrivate from "@/lib/axios.private";

export function useSaveCV() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (data) => {
      console.log('test2234133')
      console.log('Sending CV data', data);
      const response = await axiosPrivate.post("/cs/labor/cv", data);
      console.log('post',response)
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
      const response = await axiosPrivate.put(
        `/cs/labor/cv/${id}`,
        data
      );
      return response.data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries(["getAllcv"]);
    },
  });
}



