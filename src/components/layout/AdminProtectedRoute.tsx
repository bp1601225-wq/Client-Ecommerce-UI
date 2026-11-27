
import { Navigate, Outlet } from "react-router-dom";
import { adminAuthClient } from "../../lib/auth-client";

function AdminProtectedRoute() {
  const { data: session, isPending, error } =
    adminAuthClient.useSession();

  // Wait for Better Auth to check the session
  if (isPending) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-black">
        <div className="text-center">
          <div className="mx-auto mb-3 h-8 w-8 animate-spin rounded-full border-4 border-[#FD7E02]/20 border-t-[#FD7E02]" />
          <p className="text-sm text-[#FD7E02]">
            Verifying admin session...
          </p>
        </div>
      </div>
    );
  }

  // No valid admin session
  if (error || !session?.user) {
    return <Navigate to="/" replace />;
  }

  // Valid session: render protected admin pages
  return <Outlet />;
}

export default AdminProtectedRoute;
