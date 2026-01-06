import AuthLayout from "@/components/layout/auth";
import DashboardLayout from "@/components/layout/main-dashboard";
import MainLandingLayout from "@/components/layout/main-landing";
import type { RouteConfig } from "@/config/configure-route";
import { PrivateRoute } from "@/routes/private-route";
import { Route } from "react-router-dom";

export function renderRoutes(routes: RouteConfig[]) {
	return routes?.map((route) => {
		const {
			path,
			element,
			layout,
			children,
			requiresAuth: isPrivate,
			isComingSoon,
			isMaintenance,
		} = route;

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
							requiresAuth={isPrivate}
							isComingSoon={isComingSoon}
							isMaintenance={isMaintenance}
						>
							<LayoutWrapper>{element}</LayoutWrapper>
						</PrivateRoute>
					}
				>
					{renderRoutes(children)}
				</Route>
			);
		}

		return (
			<Route
				key={path}
				path={path}
				element={
					<PrivateRoute
						requiresAuth={isPrivate}
						isComingSoon={isComingSoon}
						isMaintenance={isMaintenance}
					>
						<LayoutWrapper>{element}</LayoutWrapper>
					</PrivateRoute>
				}
			/>
		);
	});
}
