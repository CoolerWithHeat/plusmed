import { useEffect, useMemo } from "react";
import { Route, Routes } from "react-router-dom";
import ScrollToTop from "@/components/scroll-to-top";
import NotFoundError from "@/pages/errors/not-found-error";
import { ErrorBoundaryLayout } from "@/providers/error-boundary-layout";
import { SuspenseLayout } from "@/providers/suspense-layout";
import { applicationRoutes } from "@/routes/routes";
import { useAuthStore } from "@/stores/auth-store";
import { renderRoutes } from "@/utils/auth/route-renderer";
import { checkingRoutesByRoute } from "@/utils/checking-route-by-role";
import { FullScreenLoader } from "../components/loader";
import type { UserRole } from "../config/configure-route";
import { ClientFetcherEnum } from "../enums/client-fetcher-type";
import { useFetchUserInfo } from "../hooks/user-info/use-fetch-user-info";
import { AuthCheck } from "../services/auth/check";

const { useCheck } = new AuthCheck();

export function RouterProvider() {
	const {
		auth: { accessToken, user },
	} = useAuthStore();

	const { mutateAsync: checkDeviceStatus, isPending } = useCheck();
	const { isLoading } = useFetchUserInfo();

	useEffect(() => {
		if (accessToken) {
			checkDeviceStatus({
				platform: ClientFetcherEnum.web,
				userAgent: window.navigator.userAgent,
			});
		}
	}, [user, accessToken]);

	/**
	 * 404 not found, when route is not found in the applicationRoutes 
	 * or user does not have access to the route based on their role.
	 */

	const filteredRoutes = useMemo(() => {
		if (!user)  {
			const publicRoutes = checkingRoutesByRoute(
				applicationRoutes,
				"guest"
			);
			return renderRoutes(publicRoutes);
		}

		const accessByRole = checkingRoutesByRoute(
			applicationRoutes,
			user?.role as UserRole || "guest",
		);
		return renderRoutes(accessByRole);
	}, [user, applicationRoutes]);

	if (isLoading || isPending) {
		return <FullScreenLoader />;
	}

	return (
		<>
			<ScrollToTop />
			<Routes>
				<Route element={<ErrorBoundaryLayout />}>
					<Route element={<SuspenseLayout />}>
						{filteredRoutes}
						<Route path="*" element={<NotFoundError />} />
					</Route>
				</Route>
			</Routes>
		</>
	);
}
