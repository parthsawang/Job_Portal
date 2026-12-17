
import { useAuth, useUser } from "@clerk/react";
import { Navigate, Outlet, useLocation } from "react-router-dom";

function ProtectedRoute({ children, allowedRoles }) {
  const { isLoaded: authLoaded, isSignedIn } = useAuth();
  const { isLoaded: userLoaded, user } = useUser();
  const location = useLocation();

  if (!authLoaded || !userLoaded) {
    return <div role="status">Checking authentication...</div>;
  }

  if (!isSignedIn) {
    return <Navigate to="/sign-in" state={{ from: location }} replace />;
  }

  const metadataRole = user?.publicMetadata?.role;
  const role =
    typeof metadataRole === "string" ? metadataRole.trim().toLowerCase() : "";
  const roleHome =
    role === "recruiter" ? "/post-job" : role === "candidate" ? "/jobs" : null;

  // User has not selected a role yet
  if (!roleHome && location.pathname !== "/onboarding") {
    return <Navigate to="/onboarding" replace />;
  }

  // User already has a role, so onboarding is not accessible
  if (roleHome && location.pathname === "/onboarding") {
    return <Navigate to={roleHome} replace />;
  }

  // Check whether the current role can access this route
  if (allowedRoles && !allowedRoles.includes(role)) {
    return <Navigate to={roleHome ?? "/onboarding"} replace />;
  }

  return children ?? <Outlet />;
}

export default ProtectedRoute;
