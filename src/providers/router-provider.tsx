import { lazy } from "react";
import { Route, BrowserRouter as Router, Routes } from "react-router-dom";
import DashboardLayout from "@/components/layout/main-dashboard";
import MainLandingLayout from "@/components/layout/main-landing";
import GeneralDashboardStats from "@/pages/dashboard/general";
import { SuspenseLayout } from "@/providers/suspense-layout";
import { PrivateRoute } from "@/routes/private-route";
import { ErrorBoundaryLayout } from "./error-boundary-layout";

const DashboardPage = lazy(() => import("@/pages/dashboard"));
const VerfyOtp = lazy(() => import("@/pages/auth/register/verfy-otp"));
const SignUpPage = lazy(() => import("@/pages/auth/register/sign-up"));
const LoginPage = lazy(() => import("@/pages/auth/login/login"));
const MainLanding = lazy(() => import("@/pages/main-landing"));
const CreditsCardsPage = lazy(() => import("@/pages/dashboard/credit-cards"));
const MakeAppointmentPage = lazy(
	() => import("@/pages/dashboard/make-appointment"),
);
const PaymentHistoryPage = lazy(
	() => import("@/pages/dashboard/payment-history"),
);
const LoginLayout = lazy(
	() => import("@/components/layout/login/login-layout"),
);
const LoginSMS = lazy(() => import("@/pages/auth/register/verfy-otp"));
const RecordsPage = lazy(() => import("@/pages/dashboard/records"));
const VisitsPage = lazy(() => import("@/pages/dashboard/visits"));
const Documents = lazy(() => import("@/pages/dashboard/documents-sidebar"));
const PrescriptionsPage = lazy(() => import("@/pages/dashboard/prescriptions"));
const SettingsSidebarPage = lazy(
	() => import("@/pages/dashboard/settings-sidebar"),
);
const ComponentsView = lazy(() => import("@/pages/components/view"));
const Specialists = lazy(
	() => import("@/pages/main-landing/pages/specialists"),
);

export function RouterProvider() {
	return (
		<Router>
			<Routes>
				<Route element={<ErrorBoundaryLayout />}>
					<Route element={<SuspenseLayout />}>
						<Route element={<MainLandingLayout />}>
							<Route path="/" element={<MainLanding />} />
						</Route>
						{/* Register layout */}
						<Route element={<LoginLayout />}>
							<Route path="/auth/login" element={<LoginPage />} />
							<Route path="/auth/login-sms" element={<LoginSMS />} />
							<Route path="/auth/sign-up" element={<SignUpPage />} />
							<Route path="/auth/verfy-sms" element={<VerfyOtp />} />
						</Route>

						<Route path="/components-view" element={<ComponentsView />} />
						<Route path="/all-specialists" element={<Specialists />} />

						<Route element={<PrivateRoute allowedRoles={[]} />}>
							<Route element={<DashboardLayout />}>
								<Route path="/dashboard" element={<DashboardPage />} />
								<Route path="/dashboard/general" element={<GeneralDashboardStats />} />
								<Route path="/credits-cards" element={<CreditsCardsPage />} />
								<Route path="/make-appointment" element={<MakeAppointmentPage />} />
								<Route path="/payment-history" element={<PaymentHistoryPage />} />
								<Route path="/records" element={<RecordsPage />} />
								<Route path="/documents" element={<Documents />} />
								<Route path="/visits" element={<VisitsPage />} />
								<Route path="/prescriptions" element={<PrescriptionsPage />} />
								<Route path="/settings-sidebar" element={<SettingsSidebarPage />} />
							</Route>
						</Route>
					</Route>
				</Route>
			</Routes>
		</Router>
	);
}
