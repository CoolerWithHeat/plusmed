import type { BaseNavItem } from "@/components/layout/main-dashboard/nav-item";
import type { RouteConfig, UserRole } from "@/config/configure-route";
import { TempRegisteredUserStorage } from "@/services/auth/registration/temp-registered-user.storage";

const { getUserInfo } = new TempRegisteredUserStorage();

export const checkingRoutesByRoute = (
	routeData: RouteConfig[] | BaseNavItem[],
): RouteConfig[] => {
	const role = getUserInfo()?.role;
	console.log(role);

	return routeData
		.map((route) => {
			if (route.roles && !route.roles.includes(role as UserRole)) {
				return null;
			}

			const children = route.children
				? checkingRoutesByRoute(route.children)
				: undefined;

			return {
				...route,
				children,
			};
		})
		.filter(Boolean) as RouteConfig[];
};
