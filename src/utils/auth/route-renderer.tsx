import { Route } from "react-router-dom";
import AuthLayout from "@/components/layout/auth";
import DashboardLayout from "@/components/layout/main-dashboard";
import MainLandingLayout from "@/components/layout/main-landing";
import type { RouteConfig, UserRole } from "@/config/configure-route";
import { PrivateRoute } from "@/routes/private-route";

export function renderRoutes(routes: RouteConfig[], userRole?: UserRole) {
	return routes.map((route) => {
		const {
			path,
			element,
			roles,
			layout,
			isComingSoon,
			isMaintenance,
			requiresAuth = false,
			children,
		} = route;

		console.log(roles, 'render route');

		// Check if user has access to this route
		const hasAccess =
			roles.includes("guest") || (userRole && roles.includes(userRole));

		if (!hasAccess) {
			return null;
		}

		const LayoutWrapper = ({
			children: routeChildren,
		}: {
			children: React.ReactNode;
		}) => {
			switch (layout) {
				case "auth":
					return <AuthLayout>{routeChildren}</AuthLayout>;
				case "dashboard":
					return <DashboardLayout>{routeChildren}</DashboardLayout>;
				case "main-landing":
					return <MainLandingLayout>{routeChildren}</MainLandingLayout>;
				default:
					return <>{routeChildren}</>;
			}
		};

		// If route has children, render nested routes
		if (children && children.length > 0) {
			return (
				<Route
					key={path}
					path={path}
					element={
						<PrivateRoute
							allowedRoles={roles}
							isComingSoon={isComingSoon}
							isMaintenance={isMaintenance}
							requiresAuth={requiresAuth}
						>
							<LayoutWrapper>{element}</LayoutWrapper>
						</PrivateRoute>
					}
				>
					{renderRoutes(children, userRole)}
				</Route>
			);
		}

		// Single route
		return (
			<Route
				key={path}
				path={path}
				element={
					<PrivateRoute
						allowedRoles={roles}
						isComingSoon={isComingSoon}
						isMaintenance={isMaintenance}
						requiresAuth={requiresAuth}
					>
						<LayoutWrapper>{element}</LayoutWrapper>
					</PrivateRoute>
				}
			/>
		);
	});
}
