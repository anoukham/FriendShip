"use client";

import { useQuery, useMutation, useQueryClient, useInfiniteQuery } from "@tanstack/react-query";
import axiosPublic from "@/lib/axios.public";
import axiosPrivate from "@/lib/axios.private";

// ============================================
// PUBLIC HOOKS (không cần auth)
// ============================================

/**
 * Lấy danh sách tin tức (PUBLIC - không cần login)
 * @param {Object} params - { page, limit, condition, search }
 * @param {Object} params.condition - { categoryCode: { eq: "value" } }
 */
export function useNews(params = {}) {
    return useQuery({
        queryKey: ["news", params],
        queryFn: async () => {
            const response = await axiosPublic.get("cs/common/news", { params });
            const { data, meta } = response.data
            // meta:{page: 1, perPage: 8, totalDocuments: 16, totalPage: 2}
            //data : array news
            return response.data;
        },
        staleTime: 5 * 60 * 1000, // 5 phút
    });
}

/**
 * Infinite Scroll / Load More
 * useInfiniteQuery combine all pages into 1 array
 * 
 * @param {Object} filters - { condition, search, limit, page }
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
        queryFn: async ({ pageParam = 1 }) => {
            const params = {
                page: pageParam,
                limit: limit,
                sort: { created: -1 },
                ...filters
            };
            
            const response = await axiosPublic.get("cs/common/news", { params });
            return response.data;
        },

        initialPageParam: 1,
        getNextPageParam: (lastPage, allPages) => {
            const config = lastPage.config;
            if (!config) return undefined;
            
            const hasMore = config.page < config.totalPage;
            if (!hasMore) return undefined;
            
            return config.page + 1;
        },

        staleTime: 5 * 60 * 1000,
    });
}


export function useNewsDetail(id) {
    return useQuery({
        queryKey: ["news", id],
        queryFn: async () => {
            const response = await axiosPublic.get(`cs/common/news/${id}`);
            return response.data;
        },
        enabled: !!id, //only fetch when id is available
    });
}

export function useCategories(params = {}) {
    return useQuery({
        queryKey: ["categories", params],
        queryFn: async () => {
            const response = await axiosPublic.get("cs/common/news-categories", { params });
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
