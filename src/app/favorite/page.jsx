"use client";

import { useSession } from "next-auth/react";
import Link from "next/link";

/**
 * Favorite Page - Protected Route Example
 */
export default function FavoritePage() {
    const { data: session } = useSession();

    // Mock favorite items
    const favorites = [
        { id: 1, title: "Công việc IT Developer", company: "Tech Corp" },
        { id: 2, title: "Marketing Manager", company: "Creative Agency" },
        { id: 3, title: "Data Analyst", company: "Data Solutions" },
    ];

    return (
        <div className="min-h-screen bg-gray-50 py-12 px-4">
            <div className="max-w-3xl mx-auto">
                {/* Header */}
                <div className="bg-white rounded-lg shadow-md p-6 mb-6">
                    <div className="flex items-center justify-between">
                        <h1 className="text-2xl font-bold text-gray-900">
                            ❤️ Công việc yêu thích
                        </h1>
                        <Link
                            href="/profile"
                            className="text-blue-600 hover:text-blue-800"
                        >
                            ← Quay lại Profile
                        </Link>
                    </div>
                    <p className="text-gray-500 mt-2">
                        Xin chào, <strong>{session?.user?.name || session?.user?.email}</strong>!
                    </p>
                </div>

                {/* Favorites List */}
                <div className="space-y-4">
                    {favorites.map((job) => (
                        <div
                            key={job.id}
                            className="bg-white rounded-lg shadow-md p-4 hover:shadow-lg transition"
                        >
                            <div className="flex items-center justify-between">
                                <div>
                                    <h3 className="font-semibold text-gray-800">{job.title}</h3>
                                    <p className="text-gray-500">{job.company}</p>
                                </div>
                                <button className="text-red-500 hover:text-red-700">
                                    🗑️ Xóa
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}
