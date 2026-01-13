"use client";

import { useQuery, useMutation, useQueryClient, useInfiniteQuery } from "@tanstack/react-query";
import axiosPublic from "@/lib/axios.public";
import axiosPrivate from "@/lib/axios.private";

// ============================================
// PUBLIC HOOKS (không cần auth)
// ============================================

/**
 * Lấy danh sách tin tức (PUBLIC - không cần login)
 * @param {Object} params - { page, limit, category, search }
 */
export function useNews(params = {}) {
    return useQuery({
        queryKey: ["news", params],
        queryFn: async () => {
            const response = await axiosPublic.get("/news", { params });
            return response.data;
        },
        staleTime: 5 * 60 * 1000, // 5 phút
    });
}

/**
 * Infinite Scroll / Load More
 * useInfiniteQuery combine all pages into 1 array
 * 
 * @param {Object} filters - { category, search }
 * @param {number} limit - (default: 10)
 * 
 * =====================================================
 * TanStack Query's useInfiniteQuery:
 * =====================================================
 * - data          : { pages: [page1, page2, ...], pageParams: [...] }
 * - fetchNextPage 
 * - hasNextPage   : Boolean 
 * - isFetchingNextPage : Boolean 
 * - isLoading     : Boolean 
 * - isError       : Boolean 
 * - error         : Error object 
 * - refetch       : Function
 * 
 * @example
 * // Use in component:
 * const { data, fetchNextPage, hasNextPage, isFetchingNextPage } = useNewsInfinite();
 * 
 * // Combine all pages into 1 array:
 * const allNews = data?.pages.flatMap(page => page.data) || [];
 * 
 * // Load more button:
 * <button onClick={() => fetchNextPage()} disabled={!hasNextPage}>Load More</button>
 */
export function useNewsInfinite(filters = {}, limit = 10) {
    return useInfiniteQuery({
        queryKey: ["news", "infinite", filters],
        queryFn: async ({ pageParam = 0 }) => {
            const response = await axiosPublic.get("/news", {
                params: {
                    ...filters,
                    offset: pageParam,
                    limit,
                },
            });
            return response.data;
        },

        initialPageParam: 0,
        getNextPageParam: (lastPage, allPages) => {
            const hasMore = lastPage.data?.length === limit;
            if (!hasMore) return undefined;
            return allPages.length * limit;
        },

        staleTime: 5 * 60 * 1000,
    });
}


export function useNewsDetail(id) {
    return useQuery({
        queryKey: ["news", id],
        queryFn: async () => {
            const response = await axiosPublic.get(`/news/${id}`);
            return response.data;
        },
        enabled: !!id, //only fetch when id is available
    });
}

export function useCategories(params = {}) {
    return useQuery({
        queryKey: ["categories", params],
        queryFn: async () => {
            const response = await axiosPublic.get("/category", { params });
            return response.data;
        },
    });
}


export function useSavedNews() {
    return useQuery({
        queryKey: ["savedNews"],
        queryFn: async () => {
            const response = await axiosPrivate.get("/user/saved-news");
            return response.data;
        },
    });
}

export function useSaveNews() {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: async (newsId) => {
            const response = await axiosPrivate.post("/user/saved-news", { newsId });
            return response.data;
        },
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ["savedNews"] });
        },
    });
}

export function useRemoveSavedNews() {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: async (newsId) => {
            const response = await axiosPrivate.delete(`/user/saved-news/${newsId}`);
            return response.data;
        },
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ["savedNews"] });
        },
    });
}
