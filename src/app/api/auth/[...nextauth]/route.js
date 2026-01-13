import NextAuth from "next-auth";
import CredentialsProvider from "next-auth/providers/credentials";
import axios from "axios";

/**
 * NextAuth v4 Configuration for App Router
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
                const isMockMode = process.env.NEXT_PUBLIC_MOCK_AUTH === "true";
                console.log("🔐 [AUTH] Mock mode:", isMockMode);

                if (isMockMode) {
                    console.log("🔐 [MOCK] Login for:", credentials.email);
                    await new Promise((r) => setTimeout(r, 500));

                    return {
                        id: "mock-user-123",
                        email: credentials.email,
                        name: credentials.email.split("@")[0],
                        accessToken: "mock-token-" + Date.now(),
                        refreshToken: "mock-refresh-" + Date.now(),
                        expiresAt: Date.now() + 7 * 24 * 60 * 60 * 1000,
                    };
                }
                // ========== END MOCK MODE ==========

                try {
                    const response = await axios.post(
                        `${process.env.PUBLIC_API_URL}/auth/login`,
                        {
                            email: credentials.email,
                            password: credentials.password,
                        }
                    );

                    const data = response.data;
                    if (data?.access_token) {
                        return {
                            id: data.user?.id || data.id,
                            email: data.user?.email || credentials.email,
                            name: data.user?.name || null,
                            accessToken: data.access_token,
                            refreshToken: data.refresh_token || null,
                            expiresAt: data.expires_at || Date.now() + 7 * 24 * 60 * 60 * 1000,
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

    secret: process.env.NEXTAUTH_SECRET || process.env.AUTH_SECRET,

    session: {
        strategy: "jwt",
        maxAge: 7 * 24 * 60 * 60,
    },

    pages: {
        signIn: "/login",
        error: "/auth/error",
    },

    callbacks: {
        async jwt({ token, user }) {
            if (user) {
                token.accessToken = user.accessToken;
                token.refreshToken = user.refreshToken;
                token.expiresAt = user.expiresAt;
                token.id = user.id;
                token.email = user.email;
                token.name = user.name;
            }
            return token;
        },

        async session({ session, token }) {
            session.user.accessToken = token.accessToken;
            session.user.id = token.id;
            session.user.email = token.email;
            session.user.name = token.name;
            session.expiresAt = token.expiresAt;
            return session;
        },
    },

    debug: process.env.NODE_ENV === "development",
};

const handler = NextAuth(authOptions);
export { handler as GET, handler as POST };
