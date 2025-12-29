import { lazy } from "react";
import type { RouteConfig } from "@/config/configure-route";
import ComponentsView from "@/pages/components/view";

const MainLanding = lazy(() => import("@/pages/main-landing"));
const Drugs = lazy(() => import("@/pages/main-landing/pages/drugs"));
const DrugsDetails = lazy(
  () => import("@/pages/main-landing/pages/drugs/drug-details")
);
const ProductDrugDetailPage = lazy(
  () => import("@/pages/main-landing/pages/drugs/product-drug-detail")
);
const PharmaciesPage = lazy(
  () => import("@/pages/main-landing/pages/pharmacies")
);
const PharmacyPage = lazy(
  () => import("@/pages/main-landing/pages/pharmacies/pharmacy-details")
);
const Specialists = lazy(
  () => import("@/pages/main-landing/pages/specialists")
);
const SymptomDetails = lazy(
  () => import("@/pages/main-landing/pages/symptoms/pages/symptoms-details")
);
const SymptomsByLetter = lazy(
  () => import("@/pages/main-landing/pages/symptoms/pages/symptoms-by-letter")
);
const SymptomsPaginated = lazy(
  () => import("@/pages/main-landing/pages/symptoms/pages/symptoms-paginated")
);
const Symptoms = lazy(() => import("@/pages/main-landing/pages/symptoms"));
const Treatments = lazy(() => import("@/pages/main-landing/pages/treatments"));
const SpecialistsAccountPage = lazy(
  () => import("@/pages/main-landing/pages/specialist-profile")
);
const Clinics = lazy(() => import("@/pages/main-landing/pages/clinics"));
const ClinicsDetails = lazy(
  () => import("@/pages/main-landing/pages/clinics/_pages/clinics-details")
);
const LoginPage = lazy(() => import("@/pages/auth/login"));
const SignUpPage = lazy(() => import("@/pages/auth/register"));
const VerfyOtp = lazy(() => import("@/pages/auth/verfy-otp"));
const ByDoctor = lazy(() => import("@/pages/auth/register/by-doctor"));
const GeneralDashboardStats = lazy(() => import("@/pages/dashboard/general"));
const DoctorsPage = lazy(() => import("@/pages/dashboard/doctors"));
const DoctorInformationPage = lazy(
  () => import("@/pages/dashboard/doctor-info")
);
const MessagesPage = lazy(() => import("@/pages/dashboard/messages"));
const CreditsCardsPage = lazy(() => import("@/pages/dashboard/credit-cards"));
const Documents = lazy(() => import("@/pages/dashboard/documents"));
const PrescriptionsPage = lazy(() => import("@/pages/dashboard/prescriptions"));
const PaymentHistoryPage = lazy(
  () => import("@/pages/dashboard/payment-history")
);
const PaymentCallbackPage = lazy(
  () => import("@/pages/dashboard/payment-callback")
);
const SettingsPage = lazy(() => import("@/pages/dashboard/settings"));
const MakeAppointmentPage = lazy(
  () => import("@/pages/dashboard/make-appointment")
);
const PatientsPage = lazy(() => import("@/pages/dashboard/patients"));
const PatientInfoPage = lazy(() => import("@/pages/dashboard/patient-info"));
const FeedbacksPage = lazy(() => import("@/pages/dashboard/feedbacks"));
const SettingsAccountPage = lazy(
  () => import("@/pages/dashboard/settings/account")
);
const SettingsAppearancePage = lazy(
  () => import("@/pages/dashboard/settings/appearance")
);
const SettingsNotificationsPage = lazy(
  () => import("@/pages/dashboard/settings/notifications")
);
const SettingsDisplayPage = lazy(
  () => import("@/pages/dashboard/settings/display")
);
const SettingsDevicesPage = lazy(
  () => import("@/pages/dashboard/settings/devices")
);
const Unauthorized = lazy(() => import("@/pages/errors/unauthorized-error"));
const Maintenance = lazy(() => import("@/pages/errors/maintenance-error"));
const ContactsPage = lazy(() => import("@/pages/main-landing/pages/contacts"));
const News = lazy(() => import("@/pages/main-landing/pages/news"));
const NewsDetails = lazy(
  () => import("@/pages/main-landing/pages/news/news-details")
);
const DoctorsPublicOffer = lazy(
  () => import("@/pages/main-landing/pages/(tems-of-use)/doctors-offer")
);
const PatientPublicOffer = lazy(
  () => import("@/pages/main-landing/pages/(tems-of-use)/patient-public-offer")
);
const PrivacyPolicy = lazy(
  () => import("@/pages/main-landing/pages/(tems-of-use)/privacy-policy")
);
const CompanyRegistration = lazy(
  () => import("@/pages/main-landing/pages/company-registration")
);

export const applicationRoutes: RouteConfig[] = [
  {
    path: "/components-view",
    element: <ComponentsView />,
    roles: ["admin", "doctor", "patient", "guest"],
    layout: "none",
  },
  {
    path: "/error/401",
    element: <Unauthorized />,
    roles: ["admin", "doctor", "patient", "guest"],
    layout: "none",
  },
  {
    path: "/error/maintenance",
    element: <Maintenance />,
    roles: ["admin", "doctor", "patient", "guest"],
    layout: "none",
  },

  // Main Landing Layout Routes
  {
    path: "/",
    element: <MainLanding />,
    roles: ["admin", "doctor", "patient", "guest"],
    layout: "main-landing",
  },
  {
    path: "/contacts",
    element: <ContactsPage />,
    roles: ["admin", "doctor", "patient", "guest"],
    layout: "main-landing",
  },
  {
    path: "/pharmacies",
    element: <PharmaciesPage />,
    roles: ["admin", "doctor", "patient", "guest"],
    layout: "main-landing",
  },
  {
    path: "/pharmacies/:id",
    element: <PharmacyPage />,
    roles: ["admin", "doctor", "patient", "guest"],
    layout: "main-landing",
  },
  {
    path: "/specialists",
    element: <Specialists />,
    roles: ["admin", "doctor", "patient", "guest"],
    layout: "main-landing",
  },
  {
    path: "/symptoms",
    element: <Symptoms />,
    roles: ["admin", "doctor", "patient", "guest"],
    layout: "main-landing",
  },
  {
    path: "/symptoms/letter/:letter",
    element: <SymptomsByLetter />,
    roles: ["admin", "doctor", "patient", "guest"],
    layout: "main-landing",
  },
  {
    path: "/symptoms/:id",
    element: <SymptomDetails />,
    roles: ["admin", "doctor", "patient", "guest"],
    layout: "main-landing",
  },
  {
    path: "/symptoms/:id/page/:page",
    element: <SymptomsPaginated />,
    roles: ["admin", "doctor", "patient", "guest"],
    layout: "main-landing",
  },
  {
    path: "/clinics",
    element: <Clinics />,
    roles: ["admin", "doctor", "patient", "guest"],
    layout: "main-landing",
  },
  {
    path: "/clinics/:id",
    element: <ClinicsDetails />,
    roles: ["admin", "doctor", "patient", "guest"],
    layout: "main-landing",
  },
  {
    path: "/treatments",
    element: <Treatments />,
    roles: ["admin", "doctor", "patient", "guest"],
    layout: "main-landing",
    isComingSoon: true,
  },
  {
    path: "/medicines",
    element: <Drugs />,
    roles: ["admin", "doctor", "patient", "guest"],
    layout: "main-landing",
  },
  {
    path: "/medicines/:slug",
    element: <DrugsDetails />,
    roles: ["admin", "doctor", "patient", "guest"],
    layout: "main-landing",
  },
  {
    path: "/medicine/:category/:drugId",
    element: <ProductDrugDetailPage />,
    roles: ["admin", "doctor", "patient", "guest"],
    layout: "main-landing",
  },
  {
    path: "/news",
    element: <News />,
    roles: ["admin", "doctor", "patient", "guest"],
    layout: "main-landing",
  },
  {
    path: "/news/:id",
    element: <NewsDetails />,
    roles: ["admin", "doctor", "patient", "guest"],
    layout: "main-landing",
  },
  {
    path: "/company-registration",
    element: <CompanyRegistration />,
    roles: ["admin", "doctor", "patient", "guest"],
    layout: "main-landing",
  },
  {
    path: "/specialists/:id",
    element: <SpecialistsAccountPage />,
    roles: ["admin", "doctor", "patient", "guest"],
    layout: "main-landing",
  },
  {
    path: "/terms-of-use/docstors-public-offer",
    element: <DoctorsPublicOffer />,
    roles: ["admin", "doctor", "patient", "guest"],
    layout: "main-landing",
  },
  {
    path: "/terms-of-use/patient-public-offer",
    element: <PatientPublicOffer />,
    roles: ["admin", "doctor", "patient", "guest"],
    layout: "main-landing",
  },
  {
    path: "/terms-of-use/privacy-policy",
    element: <PrivacyPolicy />,
    roles: ["admin", "doctor", "patient", "guest"],
    layout: "main-landing",
  },

  // Auth routes - accessible to all unauthenticated users
  {
    path: "/auth/login",
    element: <LoginPage />,
    roles: ["guest", "doctor", "patient", "admin"],
    requiresAuth: false,
    layout: "auth",
  },
  {
    path: "/auth/sign-up",
    element: <SignUpPage />,
    roles: ["guest", "doctor", "patient", "admin"],
    requiresAuth: false,
    layout: "auth",
  },
  {
    path: "/auth/verify-sms",
    element: <VerfyOtp />,
    roles: ["guest", "doctor", "patient", "admin"],
    requiresAuth: false,
    layout: "auth",
  },
  {
    path: "/auth/by-doctor",
    element: <ByDoctor />,
    roles: ["guest", "doctor", "patient", "admin"],
    requiresAuth: false,
    layout: "auth",
  },

<<<<<<< HEAD
	// Dashboard routes - role based
	{
		path: "/dashboard/general",
		element: <GeneralDashboardStats />,
		roles: ["admin", "patient", "doctor"],
		requiresAuth: true,
		layout: "dashboard",
	},
	{
		path: "/dashboard/doctors",
		element: <DoctorsPage />,
		roles: ["admin", "patient", "doctor"],
		requiresAuth: true,
		layout: "dashboard",
	},
	{
		path: "/dashboard/feedbacks",
		element: <FeedbacksPage />,
		roles: ["admin", "doctor", "patient"],
		requiresAuth: true,
		layout: "dashboard",
	},
	{
		path: "/dashboard/doctors/:doctorId",
		element: <DoctorInformationPage />,
		roles: ["admin", "patient", "doctor"],
		requiresAuth: true,
		layout: "dashboard",
	},
	{
		path: "/dashboard/messages",
		element: <MessagesPage />,
		roles: ["admin", "doctor", "patient"],
		requiresAuth: true,
		layout: "dashboard",
	},
	{
		path: "/dashboard/credit-cards",
		element: <CreditsCardsPage />,
		roles: ["doctor", "admin", "patient"],
		requiresAuth: true,
		layout: "dashboard",
	},
	{
		path: "/dashboard/documents",
		element: <Documents />,
		roles: ["admin", "doctor", "patient"],
		requiresAuth: true,
		layout: "dashboard",
	},
	{
		path: "/dashboard/prescriptions",
		element: <PrescriptionsPage />,
		roles: ["patient", "admin"],
		requiresAuth: true,
		layout: "dashboard",
	},
	{
		path: "/dashboard/payment-history",
		element: <PaymentHistoryPage />,
		roles: ["patient", "doctor", "admin"],
		requiresAuth: true,
		layout: "dashboard",
	},
	{
		path: "/dashboard/payment-callback",
		element: <PaymentCallbackPage />,
		roles: ["patient", "doctor", "admin"],
		requiresAuth: true,
		layout: "dashboard",
	},
	{
		path: "/dashboard/appointment",
		element: <MakeAppointmentPage />,
		roles: ["patient", "doctor", "admin"],
		requiresAuth: true,
		layout: "dashboard",
	},
	{
		path: "/dashboard/my-patients",
		element: <PatientsPage />,
		roles: ["doctor", "admin"],
		requiresAuth: true,
		layout: "dashboard",
	},
	{
		path: "/dashboard/my-patients/:patientId",
		element: <PatientInfoPage />,
		roles: ["doctor", "admin"],
		requiresAuth: true,
		layout: "dashboard",
	},
=======
  // Dashboard routes - role based
  {
    path: "/dashboard/general",
    element: <GeneralDashboardStats />,
    roles: ["admin", "patient", "doctor"],
    requiresAuth: true,
    layout: "dashboard",
  },
  {
    path: "/dashboard/doctors",
    element: <DoctorsPage />,
    roles: ["admin", "patient", "doctor"],
    requiresAuth: true,
    layout: "dashboard",
  },
  {
    path: "/dashboard/feedbacks",
    element: <FeedbacksPage />,
    roles: ["admin", "doctor", "patient"],
    requiresAuth: true,
    layout: "dashboard",
  },
  {
    path: "/dashboard/doctors/:doctorId",
    element: <DoctorInformationPage />,
    roles: ["admin", "patient", "doctor"],
    requiresAuth: true,
    layout: "dashboard",
  },
  {
    path: "/dashboard/messages",
    element: <MessagesPage />,
    roles: ["admin", "doctor", "patient"],
    requiresAuth: true,
    layout: "dashboard",
  },
  {
    path: "/dashboard/credit-cards",
    element: <CreditsCardsPage />,
    roles: ["doctor", "admin", "patient"],
    requiresAuth: true,
    layout: "dashboard",
  },
  {
    path: "/dashboard/documents",
    element: <Documents />,
    roles: ["admin", "doctor", "patient"],
    requiresAuth: true,
    layout: "dashboard",
  },
  {
    path: "/dashboard/prescriptions",
    element: <PrescriptionsPage />,
    roles: ["doctor", "patient", "admin"],
    requiresAuth: true,
    layout: "dashboard",
  },
  {
    path: "/dashboard/payment-history",
    element: <PaymentHistoryPage />,
    roles: ["patient", "doctor", "admin"],
    requiresAuth: true,
    layout: "dashboard",
  },
  {
    path: "/dashboard/payment-callback",
    element: <PaymentCallbackPage />,
    roles: ["patient", "doctor", "admin"],
    requiresAuth: true,
    layout: "dashboard",
  },
  {
    path: "/dashboard/appointment",
    element: <MakeAppointmentPage />,
    roles: ["patient", "doctor", "admin"],
    requiresAuth: true,
    layout: "dashboard",
  },
  {
    path: "/dashboard/my-patients",
    element: <PatientsPage />,
    roles: ["doctor", "admin"],
    requiresAuth: true,
    layout: "dashboard",
  },
  {
    path: "/dashboard/my-patients/:patientId",
    element: <PatientInfoPage />,
    roles: ["doctor", "admin"],
    requiresAuth: true,
    layout: "dashboard",
  },
>>>>>>> 5463b17f82c4bea8ab0f33b0b0fa004e247c4525

  // Settings nested routes
  {
    path: "/dashboard/settings",
    element: <SettingsPage />,
    roles: ["admin", "doctor", "patient"],
    requiresAuth: true,
    layout: "dashboard",
    children: [
      {
        path: "",
        element: <SettingsAccountPage />,
        roles: ["admin", "doctor", "patient"],
        index: true,
      },
      {
        path: "account",
        element: <SettingsAccountPage />,
        roles: ["admin", "doctor", "patient"],
      },
      {
        path: "appearance",
        element: <SettingsAppearancePage />,
        roles: ["admin", "doctor", "patient"],
      },
      {
        path: "notifications",
        element: <SettingsNotificationsPage />,
        roles: ["admin", "doctor", "patient"],
      },
      {
        path: "display",
        element: <SettingsDisplayPage />,
        roles: ["admin"],
        isComingSoon: true,
      },
      {
        path: "devices",
        element: <SettingsDevicesPage />,
        roles: ["admin", "doctor"],
      },
    ],
  },

  // Maintenance mode example
  {
    path: "/dashboard/analytics",
    element: <div>Analytics Dashboard</div>,
    roles: ["admin"],
    requiresAuth: true,
    layout: "dashboard",
    isMaintenance: true,
  },
];
