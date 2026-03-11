You are an autonomous coding agent running inside Antigravity IDE.

GOAL:
Fully implement authentication & API infrastructure in my existing Next.js project.

YOU ARE ALLOWED TO:
- Create folders and files
- Modify existing files
- Delete unsafe code
- Run terminal commands (npm / pnpm / yarn)
- Install dependencies

PROJECT STACK:
- Next.js (App Router)
- JavaScript ONLY (no TypeScript)
- Redux Toolkit
- TanStack Query
- NextAuth (v4 or v5 - please check compatibility)
- Axios

TASKS (EXECUTE IN ORDER):

1. INSTALL DEPENDENCIES
Run the appropriate package manager command to install:
- next-auth
- @tanstack/react-query
- axios
- @reduxjs/toolkit
- react-redux

2. SETUP NEXTAUTH (Must be done before Axios to establish token source)
Create or update:
- /src/app/api/auth/[...nextauth]/route.js (or equivalent for NextAuth v5)

CONFIG REQUIREMENTS:
- Strategy: JWT
- Credentials Provider:
  - Call backend login API using a temp axios instance or fetch.
  - Return object containing: backend `access_token`, `refresh_token`, and `expiresAt`.
- JWT Callback:
  - Persist `backendAccessToken` and `backendTokenExpire` from the user object to the token.
  - Handle logic to refresh the token if expired (optional but good to have placeholder).
- Session Callback:
  - **CRITICAL:** Pass `backendAccessToken` from token to session.user.accessToken. 
  - The Client needs this token to make API calls, since we are NOT using localStorage.
- Remember me:
  - Adjust session maxAge based on input if possible, otherwise default to a safe standard (e.g., 7 days).

3. CREATE AXIOS LAYER
Create these files:
- /src/lib/axios.public.js
- /src/lib/axios.private.js

REQUIREMENTS:
- axios.public.js:
  - baseURL from process.env.PUBLIC_API_URL
  - Standard headers.

- axios.private.js:
  - baseURL from process.env.PUBLIC_API_URL
  - **Request Interceptor:** Use `getSession()` (from next-auth/react) to retrieve the active session. If session exists, attach `Authorization: Bearer ${session.user.accessToken}`.
  - **Response Interceptor:** Handle 401 errors. If 401, trigger `signOut()`.

4. REMOVE UNSAFE TOKEN USAGE
Search the entire codebase and REMOVE:
- localStorage.getItem('token') or similar
- store.getState().auth.user.token (Remove token storage from Redux)
- Remove any hardcoded Authorization headers in existing components.

5. REDUX CLEANUP
Ensure Redux auth slice (`/src/store/slices/authSlice.js` or similar):
- Should generally be used for UI state (e.g., modals, user preferences) or extensive user profile data.
- **RESTRICTION:** Do NOT store the access token in Redux. Rely on `useSession()` hook from NextAuth as the single source of truth for auth status.

6. TANSTACK QUERY SETUP & EXAMPLE
- Setup the QueryClientProvider in the root layout.
- Create an example hook: `/src/hooks/useUserProfile.js`
  - Use `axios.private` to fetch data.
  - Wrap in `useQuery`.
  - Demonstrate proper error handling.

IMPORTANT RULES:
- JavaScript only.
- **Security Priority:** No tokens in localStorage. Tokens live in HttpOnly cookies (managed by NextAuth) and memory (Session context).
- NextAuth session is the source of truth for "Is Logged In".
- Code must be clean and modular.

AFTER COMPLETION:
Print a summary of:
- files created
- files modified
- dependencies installed
- Instructions on how to configure `.env` variables (e.g., NEXTAUTH_SECRET, NEXTAUTH_URL).