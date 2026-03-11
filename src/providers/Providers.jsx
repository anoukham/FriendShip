"use client";

import { useState } from "react";
import { SessionProvider } from "next-auth/react";
import { QueryClientProvider } from "@tanstack/react-query";
import { ReactQueryDevtools } from "@tanstack/react-query-devtools";
import { ReduxProvider } from "@/store/provider";
import { createQueryClient } from "@/lib/queryClient";
import I18nProvider from "@/components/I18nProvider";

/**
 * Root Providers Component
 * Combines all providers: NextAuth Session, TanStack Query, Redux, i18n
 *
 * Order matters:
 * 1. SessionProvider (outermost) - provides auth context
 * 2. I18nProvider - initializes i18n globally
 * 3. QueryClientProvider - provides data fetching context
 * 4. ReduxProvider - provides state management
 */
export function Providers({ children }) {
    // Create QueryClient once per component lifecycle
    const [queryClient] = useState(() => createQueryClient());

    return (
        <SessionProvider>
            <I18nProvider>
                <QueryClientProvider client={queryClient}>
                    <ReduxProvider>
                        {children}
                    </ReduxProvider>
                    {/* React Query Devtools - only in development */}
                    {process.env.NODE_ENV === "development" && (
                        <ReactQueryDevtools initialIsOpen={false} position="bottom" />
                    )}
                </QueryClientProvider>
            </I18nProvider>
        </SessionProvider>
    );
}
