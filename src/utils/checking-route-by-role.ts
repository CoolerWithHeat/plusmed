import type { BaseNavItem } from "@/components/layout/main-dashboard/nav-item";
import type { RouteConfig, UserRole } from "@/config/configure-route";

const PROTECTED_ROLES: Array<UserRole> = ["admin", "patient", "doctor"];
const GUEST_ROLE: UserRole = "guest";

export const checkingRoutesByRoute = (
	routeData: RouteConfig[] | BaseNavItem[],
	role: UserRole = GUEST_ROLE,
): RouteConfig[] => {
	if (!PROTECTED_ROLES.includes(role as UserRole)) {
		return routeData as RouteConfig[];
	}

	return routeData
		.map((route) => {
			if (route.roles && !route.roles.includes(role as UserRole)) {
				return null;
			}

			const children = route.children
				? checkingRoutesByRoute(route.children, role)
				: undefined;

			if (children && children.length === 0) {
				if (!route.roles) {
					return null;
				}
			}

			return {
				...route,
				children,
			};
		})
		.filter(Boolean) as RouteConfig[];
};
