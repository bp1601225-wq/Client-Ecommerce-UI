
import { createAuthClient } from "better-auth/react";
import { customSessionClient } from "better-auth/client/plugins";

// ========================================
// WHOLESALE AUTHENTICATION CLIENT
// ========================================
// Used exclusively by wholesale customers.
// Connects to the wholesale Better Auth service.
export const authClient = createAuthClient({
  baseURL: `${import.meta.env.VITE_API_URL}/wholesale-auth`,

  plugins: [
    customSessionClient(),
  ],
});

// ========================================
// ADMIN AUTHENTICATION CLIENT
// ========================================
// Used exclusively by MachLuxe administrators.
// Connects to the separate admin Better Auth service.
// Admin login route: /admin-auth/sign-in/email
export const adminAuthClient = createAuthClient({
  baseURL: `${import.meta.env.VITE_API_URL}/admin-auth`,

  plugins: [
    customSessionClient(),
  ],
});


export const useAdminSession = () => {
  const { data: session, isPending, error } = adminAuthClient.useSession();

  return {
    session,
    isPending,
    isAuthenticated: !!session?.user,
    error,
  };
};