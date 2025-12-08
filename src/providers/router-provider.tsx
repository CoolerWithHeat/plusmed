import { Route, BrowserRouter as Router, Routes } from "react-router-dom";

import DashboardLayout from "@/components/layout/main-dashboard";
import MainLandingLayout from "@/components/layout/main-landing";
import { SuspenseLayout } from "@/providers/suspense-layout";
import { PublicRoute } from "@/routes/public-route";
import { lazy } from "react";
import { ErrorBoundaryLayout } from "./error-boundary-layout";

const DashboardPage = lazy(() => import("@/pages/dashboard"));
const LoginPage = lazy(() => import("@/pages/auth/login"));
const MainLanding = lazy(() => import("@/pages/main-landing"));
const CreditsCardsPage = lazy(() => import("@/pages/dashboard/credit-cards"));
const ComponentsView = lazy(() => import("@/pages/components/view"));

export function RouterProvider() {
	return (
		<Router>
			<Routes>
				<Route element={<ErrorBoundaryLayout />}>
					<Route element={<SuspenseLayout />}>
						<Route element={<PublicRoute />}>
							<Route path="/auth/login" element={<LoginPage />} />
						</Route>
						<Route element={<MainLandingLayout />}>
							<Route path="/" element={<MainLanding />} />
						</Route>
						<Route path="/components-view" element={<ComponentsView />} />

						{/* <Route element={<PrivateRoute allowedRoles={[]} />}> */}
						<Route element={<DashboardLayout />}>
							<Route path="/dashboard" element={<DashboardPage />} />
							<Route path="/credits-cards" element={<CreditsCardsPage />} />
							{/* </Route> */}
						</Route>
					</Route>
				</Route>
			</Routes>
		</Router>
	);
}
