import ScrollToTop from "@/components/scroll-to-top";
import NotFoundError from "@/pages/errors/not-found-error";
import { ErrorBoundaryLayout } from "@/providers/error-boundary-layout";
import { SuspenseLayout } from "@/providers/suspense-layout";
import { applicationRoutes } from "@/routes/routes";
import { AuthService } from "@/services/auth/log-in";
import { useAuthStore } from "@/stores/auth-store";
import type { UserInfo } from "@/types/auth-user";
import { renderRoutes } from "@/utils/auth/route-renderer";
import { checkingRoutesByRoute } from "@/utils/checking-route-by-role";
import { useEffect } from "react";
import { Route, BrowserRouter as Router, Routes } from "react-router-dom";
import { ClientFetcherEnum } from "../enums/client-fetcher-type";
import { AuthCheck } from "../services/auth/check";

const { getLoggedInUser, setLoggedInUser } = new AuthService();

const { useCheck } = new AuthCheck();

export function RouterProvider() {
	const user = getLoggedInUser();
	const {
		auth: { setUser, accessToken },
	} = useAuthStore();

	const { mutateAsync: checkDeviceStatus } = useCheck();

	useEffect(() => {
		if (!user) {
			setLoggedInUser({
				...(user as unknown as UserInfo),
				role: "guest",
			});
		}
		setUser(user);
	}, [accessToken]);

	useEffect(() => {
		if (!user && accessToken) return;

		checkDeviceStatus({
			platform: ClientFetcherEnum.web,
			userAgent: window.navigator.userAgent,
		});
	}, [user, accessToken]);

	const accessByRole = checkingRoutesByRoute(applicationRoutes);

	const filteredRoutes = renderRoutes(accessByRole);

	return (
		<Router>
			<ScrollToTop />
			<Routes>
				<Route element={<ErrorBoundaryLayout />}>
					<Route element={<SuspenseLayout />}>
						{filteredRoutes}
						<Route path="*" element={<NotFoundError />} />
					</Route>
				</Route>
			</Routes>
		</Router>
	);
}
