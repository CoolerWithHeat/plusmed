import type { BaseNavItem } from "@/components/layout/main-dashboard/nav-item";
import type { RouteConfig, UserRole } from "@/config/configure-route";

export const checkingRoutesByRoute = (
	routeData: RouteConfig[] | BaseNavItem[],
	role: UserRole = "guest",
): RouteConfig[] => {
	return routeData
		.map((route) => {
			if (route.roles && !route.roles.includes(role as UserRole)) {
				return null;
			}

			const children = route.children
				? checkingRoutesByRoute(route.children, role)
				: undefined;

			return {
				...route,
				children,
			};
		})
		.filter(Boolean) as RouteConfig[];
};
