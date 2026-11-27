
import { Navigate, Outlet } from "react-router-dom";
import { authClient } from "../../lib/auth-client";

function WholeSaleProtectedRoute() {
  const { data: session, isPending } = authClient.useSession();



console.log("Session loading:", isPending);
// console.log("Session error:", error);
console.log("Wholesale session:", session);
console.log("Wholesale profile:", session?.user);

  if (isPending) {
    return (
      <div
        className="flex min-h-screen items-center justify-center text-sm text-gray-600"
        role="status"
      >
        verifying...
      </div>
    );
  }

  if (!session?.user) {
    return <Navigate to="/whole-sale" replace />;
  }

  return <Outlet />;
}

export default WholeSaleProtectedRoute;
