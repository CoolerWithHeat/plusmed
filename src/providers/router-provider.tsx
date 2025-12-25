import { useEffect } from "react";
import { Route, BrowserRouter as Router, Routes } from "react-router-dom";
import ScrollToTop from "@/components/scroll-to-top";
import { useUserRole } from "@/hooks/useUserRole";
import NotFoundError from "@/pages/errors/not-found-error";
import { ErrorBoundaryLayout } from "@/providers/error-boundary-layout";
import { SuspenseLayout } from "@/providers/suspense-layout";
import { applicationRoutes } from "@/routes/routes";
import { AuthService } from "@/services/auth/log-in";
import { useAuthStore } from "@/stores/auth-store";
import { renderRoutes } from "@/utils/auth/route-renderer";

const { getLoggedInUser } = new AuthService();

export function RouterProvider() {
	const user = getLoggedInUser();
	const {
		auth: { setUser },
	} = useAuthStore();
	const userRole = useUserRole();

	useEffect(() => {
		if (user) setUser(user);
	}, [user]);

	const filteredRoutes = renderRoutes(applicationRoutes, userRole)

	return (
		<Router>
			<ScrollToTop />
			<Routes>
				<Route element={<ErrorBoundaryLayout />}>
					<Route element={<SuspenseLayout />}>
						{filteredRoutes}
						{/* Catch-all route for 404 */}
						<Route path="*" element={<NotFoundError />} />
					</Route>
				</Route>
			</Routes>
		</Router>
	);
}
