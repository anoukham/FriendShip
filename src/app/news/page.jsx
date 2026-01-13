"use client";

import { useNewsInfinite, useCategories, useSaveNews } from "@/hooks/useNews";
import { useSession } from "next-auth/react";
import { useState } from "react";

/**
 * News Page với Load More (sử dụng useInfiniteQuery)
 * Data tự động gộp khi bấm Load More - giống [...state, action.payload] trong Redux
 */
export default function NewsPage() {
    const { status } = useSession();
    const [category, setCategory] = useState("");

    // Infinite Query - tự động quản lý pagination
    const {
        data,
        fetchNextPage,
        hasNextPage,
        isFetchingNextPage,
        isLoading,
        isError,
        error,
    } = useNewsInfinite({ category }, 10);

    // Lấy danh mục
    const { data: categories } = useCategories();

    // Mutation để lưu tin tức
    const saveNewsMutation = useSaveNews();

    // Gộp tất cả pages thành 1 mảng (thay cho [...state, action.payload])
    const allNews = data?.pages.flatMap((page) => page.data) || [];

    const handleSaveNews = async (newsId) => {
        if (status !== "authenticated") {
            alert("Please login to save news!");
            return;
        }
        try {
            await saveNewsMutation.mutateAsync(newsId);
            alert("News saved!");
        } catch (err) {
            alert("Error: " + err.message);
        }
    };

    if (isLoading) {
        return (
            <div className="min-h-screen flex items-center justify-center">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
            </div>
        );
    }

    if (isError) {
        return (
            <div className="min-h-screen flex items-center justify-center">
                <p className="text-red-500">Error: {error.message}</p>
            </div>
        );
    }

    return (
        <div className="max-w-4xl mx-auto py-8 px-4">
            <h1 className="text-3xl font-bold mb-2">📰 News</h1>
            <p className="text-gray-500 mb-6">
                Loaded: {allNews.length} items
            </p>

            {/* Category Filter */}
            <div className="mb-6">
                <select
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                    className="border rounded-lg px-4 py-2"
                >
                    <option value="">All Categories</option>
                    {categories?.data?.map((cat) => (
                        <option key={cat.id} value={cat.id}>
                            {cat.name}
                        </option>
                    ))}
                </select>
            </div>

            {/* News List */}
            <div className="space-y-4">
                {allNews.map((news, index) => (
                    <div
                        key={news.id || index}
                        className="bg-white rounded-lg shadow p-4 flex justify-between items-start hover:shadow-md transition"
                    >
                        <div>
                            <h2 className="text-lg font-semibold">{news.title}</h2>
                            <p className="text-gray-500 text-sm">{news.summary}</p>
                        </div>
                        <button
                            onClick={() => handleSaveNews(news.id)}
                            disabled={saveNewsMutation.isPending}
                            className="text-blue-500 hover:text-blue-700 disabled:opacity-50"
                        >
                            ❤️
                        </button>
                    </div>
                ))}
            </div>

            {/* Load More Button */}
            <div className="text-center mt-6">
                {isFetchingNextPage ? (
                    <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600 mx-auto"></div>
                ) : hasNextPage ? (
                    <button
                        onClick={() => fetchNextPage()}
                        className="px-6 py-2 bg-blue-500 text-white rounded-full hover:bg-blue-600 transition"
                    >
                        Load More
                    </button>
                ) : allNews.length > 0 ? (
                    <p className="text-gray-400">No more news</p>
                ) : (
                    <p className="text-gray-400">No news found</p>
                )}
            </div>
        </div>
    );
}
