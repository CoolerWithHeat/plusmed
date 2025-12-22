import type { Route } from "@/config/configure-route";
import type { GlobalRoleEnum } from "@/enums/roles";

export function filterRoutesByRole(
	routes: Route[],
	role: GlobalRoleEnum,
): Route[] {
	return routes.filter((route) => route.roles.includes(role));
}