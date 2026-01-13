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
 * Lấy danh sách tin tức với Infinite Scroll / Load More
 * Sử dụng useInfiniteQuery để tự động gộp các pages
 * 
 * @param {Object} filters - { category, search } - các filter cố định
 * @param {number} limit - số item mỗi lần load (default: 10)
 * 
 * =====================================================
 * TanStack Query's useInfiniteQuery TỰ ĐỘNG RETURN:
 * =====================================================
 * - data          : { pages: [page1, page2, ...], pageParams: [...] }
 * - fetchNextPage : Function để load page tiếp theo (KHÔNG CẦN TỰ ĐỊNH NGHĨA)
 * - hasNextPage   : Boolean - còn data để load không?
 * - isFetchingNextPage : Boolean - đang fetch page mới không?
 * - isLoading     : Boolean - đang loading lần đầu?
 * - isError       : Boolean - có lỗi không?
 * - error         : Error object nếu có lỗi
 * - refetch       : Function để refetch từ đầu
 * 
 * @example
 * // Trong component:
 * const { data, fetchNextPage, hasNextPage, isFetchingNextPage } = useNewsInfinite();
 * 
 * // Gộp tất cả pages thành 1 mảng (thay cho [...state, action.payload] trong Redux):
 * const allNews = data?.pages.flatMap(page => page.data) || [];
 * 
 * // Load more button:
 * <button onClick={() => fetchNextPage()} disabled={!hasNextPage}>Load More</button>
 */
export function useNewsInfinite(filters = {}, limit = 10) {
    // useInfiniteQuery sẽ return object chứa data, fetchNextPage, hasNextPage, etc.
    // Mình KHÔNG cần định nghĩa các function này - TanStack Query tự động cung cấp!
    return useInfiniteQuery({
        queryKey: ["news", "infinite", filters],

        // queryFn nhận pageParam từ TanStack Query (offset hiện tại)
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

        // Offset ban đầu = 0
        initialPageParam: 0,

        // Hàm này quyết định offset của page tiếp theo
        // Return undefined = hết data, không còn page nào để load
        getNextPageParam: (lastPage, allPages) => {
            const hasMore = lastPage.data?.length === limit;
            if (!hasMore) return undefined; // Hết data
            return allPages.length * limit;  // Offset tiếp theo
        },

        staleTime: 5 * 60 * 1000,
    });
}


/**
 * Lấy chi tiết tin tức theo ID (PUBLIC)
 */
export function useNewsDetail(id) {
    return useQuery({
        queryKey: ["news", id],
        queryFn: async () => {
            const response = await axiosPublic.get(`/news/${id}`);
            return response.data;
        },
        enabled: !!id, // Chỉ fetch khi có id
    });
}

/**
 * Lấy danh mục (PUBLIC)
 */
export function useCategories(params = {}) {
    return useQuery({
        queryKey: ["categories", params],
        queryFn: async () => {
            const response = await axiosPublic.get("/category", { params });
            return response.data;
        },
    });
}

// ============================================
// PRIVATE HOOKS (cần auth - token tự động gắn)
// ============================================

/**
 * Lấy tin tức đã lưu của user (PRIVATE - cần login)
 */
export function useSavedNews() {
    return useQuery({
        queryKey: ["savedNews"],
        queryFn: async () => {
            const response = await axiosPrivate.get("/user/saved-news");
            return response.data;
        },
    });
}

/**
 * Lưu tin tức vào danh sách yêu thích (PRIVATE)
 */
export function useSaveNews() {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: async (newsId) => {
            const response = await axiosPrivate.post("/user/saved-news", { newsId });
            return response.data;
        },
        onSuccess: () => {
            // Invalidate cache để refresh danh sách saved news
            queryClient.invalidateQueries({ queryKey: ["savedNews"] });
        },
    });
}

/**
 * Xóa tin tức khỏi danh sách yêu thích (PRIVATE)
 */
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

// ============================================
// ADMIN HOOKS (cần auth + quyền admin)
// ============================================

/**
 * Tạo tin tức mới (ADMIN - PRIVATE)
 */
export function useCreateNews() {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: async (newsData) => {
            const response = await axiosPrivate.post("/news", newsData);
            return response.data;
        },
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ["news"] });
        },
    });
}

/**
 * Cập nhật tin tức (ADMIN - PRIVATE)
 */
export function useUpdateNews() {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: async ({ id, data }) => {
            const response = await axiosPrivate.put(`/news/${id}`, data);
            return response.data;
        },
        onSuccess: (_, variables) => {
            queryClient.invalidateQueries({ queryKey: ["news"] });
            queryClient.invalidateQueries({ queryKey: ["news", variables.id] });
        },
    });
}

/**
 * Xóa tin tức (ADMIN - PRIVATE)
 */
export function useDeleteNews() {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: async (id) => {
            const response = await axiosPrivate.delete(`/news/${id}`);
            return response.data;
        },
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ["news"] });
        },
    });
}
