import NextAuth from "next-auth";
import CredentialsProvider from "next-auth/providers/credentials";
import axios from "axios";
import config from "@/lib/config";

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

                try {
                    let dataLogin = {
                        username: credentials.username,
                        password: credentials.password,
                        type: credentials.type
                    }
                    const response = await axios.post(
                        `${config.baseUrl}api/cs/auth/login`,
                        {
                            ...dataLogin
                        }
                    );

                    const data = response.data;

                    if (data?.success === false) {
                        // Throw error with backend message
                        throw new Error(data.message || "Login failed");
                    }
                    let mainData = data?.data
                    if (mainData?.token) {
                        return {
                            id: mainData?.account?.userId,
                            email: mainData.info?.email || credentials.email,
                            userName: mainData?.account?.userName,
                            name: credentials.type === 'LABOR' ? mainData.info?.firstName + ' ' + mainData.info?.lastName : mainData.info?.name || null,
                            accessToken: mainData.token,
                            type: credentials.type,
                            refreshToken: mainData.refreshToken || null,
                            expiresAt: mainData.expiresAt || Date.now() + 1 * 24 * 60 * 60 * 1000,
                        };
                    }

                    return null;
                } catch (error) {
                    console.error("Login error:", error?.response?.data || error.message);
                    // Throw the error so NextAuth can handle it properly
                    throw new Error(error?.response?.data?.message || error.message || "Login failed");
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
        error: "/login?error=true",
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
                token.userName = user.userName;
                token.type = user.type;
            }
            return token;
        },

        async session({ session, token }) {
            session.user.accessToken = token.accessToken;
            session.user.id = token.id;
            session.user.email = token.email;
            session.user.name = token.name;
            session.user.userName = token.userName;
            session.user.type = token.type;
            session.expiresAt = token.expiresAt;
            return session;
        },

        async signIn({ user, account, profile, email, credentials }) {
            return true;
        },

        async redirect({ url, baseUrl }) {
            // If there's an error in the URL, preserve it with the message
            if (url.includes('?error=true')) {
                return url;
            }
            return baseUrl;
        },
    },

    debug: process.env.NODE_ENV === "development",
};

const handler = NextAuth(authOptions);
export { handler as GET, handler as POST };
