import { Navigate, Outlet } from "react-router-dom";
import { ComingSoon } from "@/components/comming-soon";
import type { UserRole } from "@/config/configure-route";
import Maintenance from "@/pages/errors/maintenance-error";
import { useAuthStore } from "@/stores/auth-store";

interface PrivateRouteProps {
  allowedRoles?: UserRole[];
  isComingSoon?: boolean;
  isMaintenance?: boolean;
  children?: React.ReactNode;
  requiresAuth?: boolean;
}

export function PrivateRoute({
  allowedRoles = [],
  isComingSoon = false,
  isMaintenance = false,
  requiresAuth = true,
  children,
}: PrivateRouteProps) {
  const {
    auth: { isAuthenticated, user },
  } = useAuthStore();

  console.log({
    isAuthenticated,
    user,
    allowedRoles,
    requiresAuth,
    isComingSoon,
    isMaintenance
  });

  // Handle maintenance mode
  if (isMaintenance) {
    return <Maintenance />;
  }

  // Handle coming soon pages
  if (isComingSoon) {
    return <ComingSoon />;
  }

  // Handle authentication
  if (requiresAuth && !isAuthenticated) {
    console.log("Not authenticated, redirecting to login");
    return <Navigate to="/auth/login" replace />;
  }


  if (requiresAuth && allowedRoles.length > 0) {
    const userRole = user?.role as UserRole;
    
    console.log("Checking authorization:", {
      userRole,
      allowedRoles,
      hasRole: userRole && allowedRoles.includes(userRole)
    });

    if (!userRole || !allowedRoles.includes(userRole)) {
      console.log("Not authorized, redirecting to 401");
      return <Navigate to="/error/401" replace />;
    }
  }

  return children ? children : <Outlet />;
}