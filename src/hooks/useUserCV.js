"use client";

import { useInfiniteQuery, useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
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


export function useCVInfinite(filters = {}) {
    return useInfiniteQuery({
        queryKey: ["infinite"],
        queryFn: async ({ pageParam = 1 }) => {
            const params = {
                page: pageParam,
                limit: 3,
                // ...filters //{[page:2]}
            };
            
            const response = await axiosPrivate.get(`/cs/labor/cv`, { params });
            // console.log('data321', response)
            return response.data;
        },

        initialPageParam: 1,
        getNextPageParam: (data, allPages) => {
            // console.log('config2134', data)
            const config = data.meta;
            if (!config) return undefined;
            
            const hasMore = config.page < config.totalPage;
            if (!hasMore) return undefined;
            return config.page + 1;
        },

        staleTime: 5 * 60 * 1000,
    });
}


export function useGetDefaultCV() {
  return useQuery({
    queryKey: ["defaultCV"],
    queryFn: async () => {
      const response = await axiosPrivate.get(`/cs/labor/cv`, {
        params: { isDefault: true },
      });
      return response.data;
    },
    refetchOnMount: true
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

        throw error; 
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



export function useSetDefaultCV() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (id) => {
      const response = await axiosPrivate.put(
        `/cs/labor/cv/${id}/set-default`
      );
      return response.data;
    },

    onSuccess: () => {
      // refresh list
      queryClient.invalidateQueries(["infinite"]);
      queryClient.invalidateQueries(["defaultCV"]);
    },
  });
}
