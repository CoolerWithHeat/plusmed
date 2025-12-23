import { useEffect } from "react";
import { Route, BrowserRouter as Router, Routes } from "react-router-dom";
import ScrollToTop from "@/components/scroll-to-top";
import { useUserRole } from "@/hooks/useUserRole";
import NotFoundError from "@/pages/errors/not-found-error";
import { ErrorBoundaryLayout } from "@/providers/error-boundary-layout";
import { SuspenseLayout } from "@/providers/suspense-layout";
import { PrivateRoute } from "@/routes/private-route";
import { routes } from "@/routes/routes";
import { AuthService } from "@/services/auth/log-in";
import { useAuthStore } from "@/stores/auth-store";
import { renderRoutes } from "@/utils/auth/route-renderer";

const { getLoginUser } = new AuthService();

export function RouterProvider() {
	const user = getLoginUser();
	const {
		auth: { setUser },
	} = useAuthStore();
	const userRole = useUserRole();

	useEffect(() => {
		if (user) setUser(user);
	}, [user]);

	const filteredRoutes = renderRoutes(routes, userRole).filter(Boolean);

	console.log(filteredRoutes, 'filteredRoutes');

	return (
		<Router>
			<ScrollToTop />
			<Routes>
				<Route element={<ErrorBoundaryLayout />}>
					<Route element={<SuspenseLayout />}>
						{filteredRoutes}
						{/* Catch-all route for 404 */}
						<Route
							path="*"
							element={
								<PrivateRoute>
									<NotFoundError />
								</PrivateRoute>
							}
						/>
					</Route>
				</Route>
			</Routes>
		</Router>
	);
}
