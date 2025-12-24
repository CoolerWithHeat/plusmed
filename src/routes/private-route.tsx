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

	console.log(isAuthenticated, "isAuthenticated");

	if (isMaintenance) {
		return <Maintenance />;
	}

	if (isComingSoon) {
		return <ComingSoon />;
	}

	if (requiresAuth && allowedRoles.length > 0) {
		const userRole = user?.role as unknown as UserRole;

		if (!userRole || !allowedRoles.includes(userRole)) {
			return <Navigate to="/error/401" replace />;
		}
	}

	return children ? children : <Outlet />;
}
