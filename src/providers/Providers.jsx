"use client";

import { useState } from "react";
import { SessionProvider } from "next-auth/react";
import { QueryClientProvider } from "@tanstack/react-query";
import { ReactQueryDevtools } from "@tanstack/react-query-devtools";
import { ReduxProvider } from "@/store/provider";
import { createQueryClient } from "@/lib/queryClient";

/**
 * Root Providers Component
 * Combines all providers: NextAuth Session, TanStack Query, Redux
 *
 * Order matters:
 * 1. SessionProvider (outermost) - provides auth context
 * 2. QueryClientProvider - provides data fetching context
 * 3. ReduxProvider - provides state management
 */
export function Providers({ children }) {
    // Create QueryClient once per component lifecycle
    const [queryClient] = useState(() => createQueryClient());

    return (
        <SessionProvider>
            <QueryClientProvider client={queryClient}>
                <ReduxProvider>
                    {children}
                </ReduxProvider>
                {/* React Query Devtools - only in development */}
                {process.env.NODE_ENV === "development" && (
                    <ReactQueryDevtools initialIsOpen={false} position="bottom" />
                )}
            </QueryClientProvider>
        </SessionProvider>
    );
}
