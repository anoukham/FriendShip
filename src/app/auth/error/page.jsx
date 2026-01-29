"use client";

import { useSearchParams } from "next/navigation";
import Link from "next/link";
import { Suspense } from "react";

/**
 * Error Messages Map
 * Maps NextAuth error codes to user-friendly messages
 */
const errorMessages = {
    Configuration: "System error, please try again later.", //"Lỗi cấu hình server. Vui lòng liên hệ admin.", 
    AccessDenied: "You do not have permission to access this page.",
    Verification: "The verification link has expired or has been used.",
    CredentialsSignin: "Email or password is incorrect.",
    SessionRequired: "Please log in to continue.",
    Default: "An error occurred. Please try again.",
    OAuthCallback: "OAuth authentication error. Please try again.",
    OAuthSignin: "Unable to connect to the OAuth provider.",
    Callback: "Authentication callback error.",
};

function ErrorContent() {
    const searchParams = useSearchParams();
    const error = searchParams.get("error");

    // Get the actual error message from backend if available
    const getBackendMessage = () => {
        const message = searchParams.get("message");
        if (message && message !== "CredentialsSignin") {
            return decodeURIComponent(message);
        }
        return null;
    };

    const backendMessage = getBackendMessage();
    const errorMessage = backendMessage || errorMessages[error] || errorMessages.Default;

    return (
        <div className="min-h-screen flex items-center justify-center bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
            <div className="max-w-md w-full space-y-8">
                {/* Error Icon */}
                <div className="text-center">
                    <div className="mx-auto h-16 w-16 flex items-center justify-center rounded-full bg-red-100">
                        <svg
                            className="h-8 w-8 text-red-600"
                            fill="none"
                            viewBox="0 0 24 24"
                            stroke="currentColor"
                        >
                            <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth={2}
                                d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"
                            />
                        </svg>
                    </div>

                    <h2 className="mt-6 text-center text-3xl font-extrabold text-gray-900">
                        Login failed
                    </h2>

                    <p className="mt-2 text-center text-sm text-gray-600">
                        Error code: <code className="bg-gray-100 px-2 py-1 rounded">{error || "Unknown"}</code>
                    </p>
                </div>

                {/* Error Message */}
                <div className="bg-red-50 border border-red-200 rounded-lg p-4">
                    <div className="flex">
                        <div className="flex-shrink-0">
                            <svg
                                className="h-5 w-5 text-red-400"
                                viewBox="0 0 20 20"
                                fill="currentColor"
                            >
                                <path
                                    fillRule="evenodd"
                                    d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z"
                                    clipRule="evenodd"
                                />
                            </svg>
                        </div>
                        <div className="ml-3">
                            <p className="text-sm text-red-700">{errorMessage}</p>
                        </div>
                    </div>
                </div>

                {/* Actions */}
                <div className="space-y-3">
                    <Link
                        href="/login"
                        className="w-full flex justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
                    >
                        Try login again
                    </Link>

                    <Link
                        href="/"
                        className="w-full flex justify-center py-2 px-4 border border-gray-300 rounded-md shadow-sm text-sm font-medium text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
                    >
                        Go to home
                    </Link>
                </div>
            </div>
        </div>
    );
}

export default function AuthErrorPage() {
    return (
        <Suspense fallback={
            <div className="min-h-screen flex items-center justify-center">
                <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
            </div>
        }>
            <ErrorContent />
        </Suspense>
    );
}
