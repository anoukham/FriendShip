"use client";

import { useSession, signOut } from "next-auth/react";
import Link from "next/link";

/**
 * Profile Page - Protected Route Example
 * This page requires authentication
 */
export default function ProfilePage() {
    const { data: session, status } = useSession();

    if (status === "loading") {
        return (
            <div className="min-h-screen flex items-center justify-center">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-gray-50 py-12 px-4">
            <div className="max-w-3xl mx-auto">
                {/* Header */}
                <div className="bg-white rounded-lg shadow-md p-6 mb-6">
                    <div className="flex items-center justify-between">
                        <h1 className="text-2xl font-bold text-gray-900">
                            👤 Profile
                        </h1>
                        <button
                            onClick={() => signOut({ callbackUrl: "/" })}
                            className="px-4 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600 transition"
                        >
                            Logout
                        </button>
                    </div>
                </div>

                {/* User Info Card */}
                <div className="bg-white rounded-lg shadow-md p-6 mb-6">
                    <h2 className="text-lg font-semibold text-gray-800 mb-4">
                        Account Information
                    </h2>
                    <div className="space-y-3">
                        <div className="flex items-center">
                            <span className="w-32 text-gray-500">Email:</span>
                            <span className="font-medium">{session?.user?.email}</span>
                        </div>
                        <div className="flex items-center">
                            <span className="w-32 text-gray-500">Name:</span>
                            <span className="font-medium">
                                {session?.user?.name || "Not updated"}
                            </span>
                        </div>
                        <div className="flex items-center">
                            <span className="w-32 text-gray-500">User ID:</span>
                            <span className="font-mono text-sm bg-gray-100 px-2 py-1 rounded">
                                {session?.user?.id}
                            </span>
                        </div>
                    </div>
                </div>

                {/* Session Debug (Development Only) */}
                <div className="bg-gray-800 rounded-lg shadow-md p-6 mb-6">
                    <h2 className="text-lg font-semibold text-white mb-4">
                        🔧 Debug Session (Dev Only)
                    </h2>
                    <pre className="text-green-400 text-sm overflow-auto">
                        {JSON.stringify(session, null, 2)}
                    </pre>
                </div>

                {/* Navigation */}
                <div className="bg-white rounded-lg shadow-md p-6">
                    <h2 className="text-lg font-semibold text-gray-800 mb-4">
                        Other Protected Pages
                    </h2>
                    <div className="flex gap-4">
                        <Link
                            href="/favorite"
                            className="px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition"
                        >
                            ❤️ Favorite
                        </Link>
                        <Link
                            href="/request"
                            className="px-4 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600 transition"
                        >
                            📋 Request
                        </Link>
                        <Link
                            href="/"
                            className="px-4 py-2 bg-gray-500 text-white rounded-lg hover:bg-gray-600 transition"
                        >
                            🏠 Home
                        </Link>
                    </div>
                </div>
            </div>
        </div>
    );
}
