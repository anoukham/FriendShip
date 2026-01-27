"use client";

import React from "react";
import { useSession, signOut } from "next-auth/react";
import Link from "next/link";

const MyProfile = ({ setSelectMenu }) => {
  const { data: session, status } = useSession();
  return (
    <div className="bg-gray-50 h-full py-12 px-4">
      {/* Header */}
      <div className="bg-white rounded-lg shadow-md p-6 mb-8">
        <div className="flex items-center justify-between">
          <h1 className="text-xl font-bold text-gray-900">👤 Profile</h1>
          <button
            onClick={() => signOut({ callbackUrl: "/" })}
            className="cursor-pointer px-4 py-2 text-xs sm:text-sm bg-red-500 text-white rounded-lg hover:bg-red-600 transition"
          >
            Logout
          </button>
        </div>
      </div>

      <div className="flex flex-col sm:flex-row justify-between gap-8">
        {/* User Info Card */}
        <div className="flex-1/2 bg-white rounded-lg shadow-md p-6 mb-6">
          <h2 className="text-base sm:text-lg font-semibold text-gray-800 mb-4">
            Account Information
          </h2>
          <div className="space-y-3">
            <div className="flex flex-col md:flex-row md:items-center">
              <span className="w-32 text-gray-500">Email:</span>
              <span className="font-medium">{session?.user?.email}</span>
            </div>
            <div className="flex flex-col md:flex-row md:items-center">
              <span className="w-32 text-gray-500">Name:</span>
              <span className="font-medium">
                {session?.user?.name || "Not updated"}
              </span>
            </div>
            <div className="flex flex-col md:flex-row md:items-center">
              <span className="w-32 text-gray-500">User ID:</span>
              <span className="font-mono text-sm bg-gray-100 w-fit px-2 py-1 rounded">
                {session?.user?.id}
              </span>
            </div>
          </div>
        </div>

        {/* Session Debug (Development Only) */}
        {/* <div className="bg-gray-800 rounded-lg shadow-md p-6 mb-6">
          <h2 className="text-lg font-semibold text-white mb-4">
            🔧 Debug Session (Dev Only)
          </h2>
          <pre className="text-green-400 text-sm overflow-auto">
            {JSON.stringify(session, null, 2)}
          </pre>
        </div> */}

        {/* Navigation */}
        <div className="flex-1/2 bg-white rounded-lg shadow-md p-6">
          <h2 className="text-base sm:text-lg font-semibold text-gray-800 mb-4">
            Other Protected Pages
          </h2>
          <div className="flex gap-4 flex-wrap text-sm sm:text-base">
            <button
              onClick={() => setSelectMenu("Saved Jobs")}
              className="cursor-pointer px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition"
            >
              ❤️ SavedJob
            </button>
            <button
              onClick={() => setSelectMenu("Requests")}
              className="cursor-pointer px-4 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600 transition"
            >
              📋 Request
            </button>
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
};

export default MyProfile;
