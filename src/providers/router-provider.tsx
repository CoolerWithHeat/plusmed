import { lazy, useEffect } from "react";
import { Route, BrowserRouter as Router, Routes } from "react-router-dom";
import AuthLayout from "@/components/layout/auth";
import DashboardLayout from "@/components/layout/main-dashboard";
import MainLandingLayout from "@/components/layout/main-landing";
import ScrollToTop from "@/components/scroll-to-top";
import ComponentsView from "@/pages/components/view";
import DoctorsPublicOffer from "@/pages/main-landing/pages/(tems-of-use)/doctors-offer";
import PatientPublicOffer from "@/pages/main-landing/pages/(tems-of-use)/patient-public-offer";
import PrivacyPolicy from "@/pages/main-landing/pages/(tems-of-use)/privacy-policy";
import CompanyRegistration from "@/pages/main-landing/pages/company-registration";
import { SuspenseLayout } from "@/providers/suspense-layout";
import { PrivateRoute } from "@/routes/private-route";
import { AuthService } from "@/services/auth/log-in";
import { useAuthStore } from "@/stores/auth-store";
import { ErrorBoundaryLayout } from "./error-boundary-layout";

const MainLanding = lazy(() => import("@/pages/main-landing"));

const Drugs = lazy(() => import("@/pages/main-landing/pages/drugs"));
const DrugsDetails = lazy(
	() => import("@/pages/main-landing/pages/drugs/drug-details"),
);
const ProductDrugDetailPage = lazy(
	() => import("@/pages/main-landing/pages/drugs/product-drug-detail"),
);

const PharmaciesPage = lazy(
	() => import("@/pages/main-landing/pages/pharmacies"),
);
const PharmacyPage = lazy(
	() => import("@/pages/main-landing/pages/pharmacies/pharmacy-details"),
);
const Specialists = lazy(
	() => import("@/pages/main-landing/pages/specialists"),
);
const SymptomDetails = lazy(
	() => import("@/pages/main-landing/pages/symptoms/pages/symptoms-details"),
);

const Symptoms = lazy(() => import("@/pages/main-landing/pages/symptoms"));

const Treatments = lazy(() => import("@/pages/main-landing/pages/treatments"));

const SpecialistsAccountPage = lazy(
	() => import("@/pages/main-landing/pages/specialist-profile"),
);
const Clinics = lazy(() => import("@/pages/main-landing/pages/clinics"));
const ClinicsDetails = lazy(
	() => import("@/pages/main-landing/pages/clinics/_pages/clinics-details"),
);

// Auth
const LoginPage = lazy(() => import("@/pages/auth/login"));
const LoginSMS = lazy(() => import("@/pages/auth/verfy-otp"));
const SignUpPage = lazy(() => import("@/pages/auth/register"));
const VerfyOtp = lazy(() => import("@/pages/auth/verfy-otp"));
const ByDoctor = lazy(() => import("@/pages/auth/register/by-doctor"));

// Dashboard
const GeneralDashboardStats = lazy(() => import("@/pages/dashboard/general"));
const DoctorsPage = lazy(() => import("@/pages/dashboard/doctors"));
const DoctorInformationPage = lazy(
	() => import("@/pages/dashboard/doctor-info"),
);
const MessagesPage = lazy(() => import("@/pages/dashboard/messages"));
const CreditsCardsPage = lazy(() => import("@/pages/dashboard/credit-cards"));
const Documents = lazy(() => import("@/pages/dashboard/documents"));
const PrescriptionsPage = lazy(() => import("@/pages/dashboard/prescriptions"));
const PaymentHistoryPage = lazy(
	() => import("@/pages/dashboard/payment-history"),
);
const SettingsPage = lazy(() => import("@/pages/dashboard/settings"));
const MakeAppointmentPage = lazy(
	() => import("@/pages/dashboard/make-appointment"),
);
const RecordsPage = lazy(() => import("@/pages/dashboard/records"));
const VisitsPage = lazy(() => import("@/pages/dashboard/visits"));
const FeedbacksPage = lazy(() => import("@/pages/dashboard/feedbacks"));
const SettingsAccountPage = lazy(
	() => import("@/pages/dashboard/settings/account"),
);
const SettingsAppearancePage = lazy(
	() => import("@/pages/dashboard/settings/appearance"),
);
const SettingsNotificationsPage = lazy(
	() => import("@/pages/dashboard/settings/notifications"),
);
const SettingsDisplayPage = lazy(
	() => import("@/pages/dashboard/settings/display"),
);
const SettingsDevicesPage = lazy(
	() => import("@/pages/dashboard/settings/devices"),
);
// Errors
const NotFound = lazy(() => import("@/pages/errors/not-found-error"));
const Unauthorized = lazy(() => import("@/pages/errors/unauthorized-error"));
const Maintenance = lazy(() => import("@/pages/errors/maintenance-error"));

const ContactsPage = lazy(() => import("@/pages/main-landing/pages/contacts"));
const News = lazy(() => import("@/pages/main-landing/pages/news"));
const NewsDetails = lazy(
	() => import("@/pages/main-landing/pages/news/news-details"),
);

const { getLoginUser } = new AuthService();

export function RouterProvider() {
	const user = getLoginUser();
	const {
		auth: { setUser },
	} = useAuthStore();

	useEffect(() => {
		if (user) setUser(user);
	}, [user]);

	return (
		<Router>
			<ScrollToTop />
			<Routes>
				<Route element={<ErrorBoundaryLayout />}>
					<Route element={<SuspenseLayout />}>
						<Route path="/components-view" element={<ComponentsView />} />

						{/* Error Pages */}
						<Route path="/error/401" element={<Unauthorized />} />
						<Route path="/error/maintenance" element={<Maintenance />} />

						{/* Main Landing Layout */}
						<Route element={<MainLandingLayout />}>
							<Route path="/" element={<MainLanding />} />
							<Route path="/contacts" element={<ContactsPage />} />
							<Route path="/pharmacies" element={<PharmaciesPage />} />
							<Route path="/pharmacies/:id" element={<PharmacyPage />} />
							<Route path="/specialists" element={<Specialists />} />
							<Route path="/symptoms" element={<Symptoms />} />
							<Route path="/symptoms/:id" element={<SymptomDetails />} />
							<Route path="/clinics" element={<Clinics />} />
							<Route path="/clinics/:id" element={<ClinicsDetails />} />
							<Route path="/treatments" element={<Treatments />} />

							<Route path="/medicines" element={<Drugs />} />
							<Route path="/medicines/:slug" element={<DrugsDetails />} />
							<Route
								path="/medicine/:category/:drugId"
								element={<ProductDrugDetailPage />}
							/>

							<Route path="/news" element={<News />} />
							<Route path="/news/:id" element={<NewsDetails />} />
							<Route path="/company-registration" element={<CompanyRegistration />} />

							<Route path="/specialists/:id" element={<SpecialistsAccountPage />} />

							<Route
								path="/terms-of-use/docstors-public-offer"
								element={<DoctorsPublicOffer />}
							/>
							<Route
								path="/terms-of-use/patient-public-offer"
								element={<PatientPublicOffer />}
							/>
							<Route path="/terms-of-use/privacy-policy" element={<PrivacyPolicy />} />
						</Route>

						{/* Auth layout */}
						<Route element={<AuthLayout />}>
							<Route path="/auth/login" element={<LoginPage />} />
							<Route path="/auth/login-sms" element={<LoginSMS />} />
							<Route path="/auth/sign-up" element={<SignUpPage />} />
							<Route path="/auth/verify-sms" element={<VerfyOtp />} />
							<Route path="/auth/by-doctor" element={<ByDoctor />} />
						</Route>

						<Route element={<PrivateRoute allowedRoles={[]} />}>
							<Route element={<DashboardLayout />}>
								<Route path="/dashboard/general" element={<GeneralDashboardStats />} />
								<Route path="/dashboard/doctors" element={<DoctorsPage />} />
								<Route path="/dashboard/feedbacks" element={<FeedbacksPage />} />
								<Route
									path="/dashboard/doctors/:doctorId"
									element={<DoctorInformationPage />}
								/>
								<Route path="/dashboard/messages" element={<MessagesPage />} />
								<Route path="/dashboard/credit-cards" element={<CreditsCardsPage />} />
								<Route path="/dashboard/documents" element={<Documents />} />
								<Route
									path="/dashboard/prescriptions"
									element={<PrescriptionsPage />}
								/>
								<Route
									path="/dashboard/payment-history"
									element={<PaymentHistoryPage />}
								/>
								<Route
									path="/dashboard/appointment"
									element={<MakeAppointmentPage />}
								/>
								<Route path="/dashboard/records" element={<RecordsPage />} />
								<Route path="/dashboard/visits" element={<VisitsPage />} />

								<Route path="/dashboard/settings" element={<SettingsPage />}>
									<Route index element={<SettingsAccountPage />} />
									<Route path="account" element={<SettingsAccountPage />} />
									<Route path="appearance" element={<SettingsAppearancePage />} />
									<Route path="notifications" element={<SettingsNotificationsPage />} />
									<Route path="display" element={<SettingsDisplayPage />} />
									<Route path="devices" element={<SettingsDevicesPage />} />
								</Route>
							</Route>
						</Route>
						<Route path="*" element={<NotFound />} />
					</Route>
				</Route>
			</Routes>
		</Router>
	);
}
