import CredentialsProvider from "next-auth/providers/credentials";
import axios from "axios";

/**
 * NextAuth configuration options
 * Uses JWT strategy with Credentials provider
 */
export const authOptions = {
    providers: [
        CredentialsProvider({
            name: "Credentials",
            credentials: {
                email: { label: "Email", type: "email" },
                password: { label: "Password", type: "password" },
                rememberMe: { label: "Remember Me", type: "checkbox" },
            },
            async authorize(credentials) {
                // ========== MOCK MODE ==========
                // Set NEXT_PUBLIC_MOCK_AUTH=true in .env to enable mock mode for testing
                const isMockMode = process.env.NEXT_PUBLIC_MOCK_AUTH === 'true';

                if (isMockMode) {
                    console.log("🔐 [MOCK MODE] Simulating successful login for:", credentials.email);

                    // Simulate API delay
                    await new Promise(resolve => setTimeout(resolve, 500));

                    // Mock successful login - accept any email/password
                    return {
                        id: "mock-user-123",
                        email: credentials.email,
                        name: credentials.email.split("@")[0],
                        accessToken: "mock-access-token-" + Date.now(),
                        refreshToken: "mock-refresh-token-" + Date.now(),
                        expiresAt: Date.now() + 7 * 24 * 60 * 60 * 1000,
                        rememberMe: credentials.rememberMe === "true",
                    };
                }
                // ========== END MOCK MODE ==========

                try {
                    // Call backend login API
                    const response = await axios.post(
                        `${process.env.PUBLIC_API_URL}/auth/login`,
                        {
                            email: credentials.email,
                            password: credentials.password,
                        }
                    );

                    const data = response.data;

                    if (data && data.access_token) {
                        // Return user object with tokens
                        return {
                            id: data.user?.id || data.id,
                            email: data.user?.email || credentials.email,
                            name: data.user?.name || null,
                            accessToken: data.access_token,
                            refreshToken: data.refresh_token || null,
                            expiresAt: data.expires_at || Date.now() + 7 * 24 * 60 * 60 * 1000,
                            rememberMe: credentials.rememberMe === "true",
                        };
                    }

                    return null;
                } catch (error) {
                    console.error("Login error:", error?.response?.data || error.message);
                    return null;
                }
            },
        }),
    ],

    session: {
        strategy: "jwt",
        // Default 7 days, can be adjusted based on rememberMe
        maxAge: 7 * 24 * 60 * 60,
    },

    pages: {
        signIn: "/login",
        error: "/auth/error",
    },

    callbacks: {
        /**
         * JWT Callback
         * Persists backend tokens to the JWT token
         */
        async jwt({ token, user, trigger, session }) {
            // Initial sign in - persist tokens from user object
            if (user) {
                token.accessToken = user.accessToken;
                token.refreshToken = user.refreshToken;
                token.expiresAt = user.expiresAt;
                token.id = user.id;
                token.email = user.email;
                token.name = user.name;
            }

            // Handle session update (e.g., after token refresh)
            if (trigger === "update" && session?.accessToken) {
                token.accessToken = session.accessToken;
                token.expiresAt = session.expiresAt;
            }

            // Token refresh logic placeholder
            // Uncomment and customize when backend supports token refresh
            /*
            const shouldRefresh = token.expiresAt && Date.now() > token.expiresAt - 5 * 60 * 1000;
            if (shouldRefresh && token.refreshToken) {
              try {
                const response = await axios.post(
                  `${process.env.PUBLIC_API_URL}/auth/refresh`,
                  { refresh_token: token.refreshToken }
                );
                token.accessToken = response.data.access_token;
                token.expiresAt = response.data.expires_at;
              } catch (error) {
                console.error("Token refresh failed:", error);
                // Force re-login
                return { ...token, error: "RefreshTokenError" };
              }
            }
            */

            return token;
        },

        /**
         * Session Callback
         * CRITICAL: Exposes accessToken to client via session.user.accessToken
         */
        async session({ session, token }) {
            // Pass backend access token to session for client-side API calls
            session.user.accessToken = token.accessToken;
            session.user.id = token.id;
            session.user.email = token.email;
            session.user.name = token.name;
            session.expiresAt = token.expiresAt;

            // Pass error state if token refresh failed
            if (token.error) {
                session.error = token.error;
            }

            return session;
        },
    },

    // Enable debug in development
    debug: process.env.NODE_ENV === "development",
};
