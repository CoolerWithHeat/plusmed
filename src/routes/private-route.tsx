import { ComingSoon } from "@/components/comming-soon";
import type { UserRole } from "@/config/configure-route";
import Maintenance from "@/pages/errors/maintenance-error";
import { useAuthStore } from "@/stores/auth-store";
import { Navigate, Outlet } from "react-router-dom";

interface PrivateRouteProps {
	allowedRoles?: UserRole[];
	isComingSoon?: boolean;
	isMaintenance?: boolean;
	children?: React.ReactNode;
	requiresAuth?: boolean;
}

export function PrivateRoute({
	isComingSoon = false,
	isMaintenance = false,
	requiresAuth = true,
	children,
}: PrivateRouteProps) {
	const {
		auth: { isAuthenticated },
	} = useAuthStore();

	console.log("isComingSoon", isComingSoon);
	console.log("isMaintenance", isMaintenance);
	console.log("isAuthenticated", isAuthenticated);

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

	return children ? children : <Outlet />;
}
