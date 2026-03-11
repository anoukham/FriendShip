"use client";

import { useSession } from "next-auth/react";
import Link from "next/link";

/**
 * Request Page - Protected Route Example
 */
export default function RequestPage() {
    const { data: session } = useSession();

    // Mock request items
    const requests = [
        { id: 1, title: "Ứng tuyển Senior Developer", status: "pending", date: "2026-01-10" },
        { id: 2, title: "Ứng tuyển Project Manager", status: "approved", date: "2026-01-08" },
        { id: 3, title: "Ứng tuyển UX Designer", status: "rejected", date: "2026-01-05" },
    ];

    const statusColors = {
        pending: "bg-yellow-100 text-yellow-800",
        approved: "bg-green-100 text-green-800",
        rejected: "bg-red-100 text-red-800",
    };

    const statusLabels = {
        pending: "Đang chờ",
        approved: "Đã duyệt",
        rejected: "Từ chối",
    };

    return (
        <div className="min-h-screen bg-gray-50 py-12 px-4">
            <div className="max-w-3xl mx-auto">
                {/* Header */}
                <div className="bg-white rounded-lg shadow-md p-6 mb-6">
                    <div className="flex items-center justify-between">
                        <h1 className="text-2xl font-bold text-gray-900">
                            📋 Yêu cầu của tôi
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

                {/* Requests List */}
                <div className="space-y-4">
                    {requests.map((req) => (
                        <div
                            key={req.id}
                            className="bg-white rounded-lg shadow-md p-4 hover:shadow-lg transition"
                        >
                            <div className="flex items-center justify-between">
                                <div>
                                    <h3 className="font-semibold text-gray-800">{req.title}</h3>
                                    <p className="text-gray-500 text-sm">{req.date}</p>
                                </div>
                                <span
                                    className={`px-3 py-1 rounded-full text-sm font-medium ${statusColors[req.status]}`}
                                >
                                    {statusLabels[req.status]}
                                </span>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}
