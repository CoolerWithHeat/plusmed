import type { RouteConfig } from "@/config/configure-route";
import ComponentsView from "@/pages/components/view";
import { lazy } from "react";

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
const SymptomsByLetter = lazy(
  () => import("@/pages/main-landing/pages/symptoms/pages/symptoms-by-letter"),
);
const SymptomsPaginated = lazy(
  () => import("@/pages/main-landing/pages/symptoms/pages/symptoms-paginated"),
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
const LoginPage = lazy(() => import("@/pages/auth/login"));
const SignUpPage = lazy(() => import("@/pages/auth/register"));
const AdminLoginPage = lazy(() => import("@/pages/auth/login/admin-login"));
const VerfyOtp = lazy(() => import("@/pages/auth/verfy-otp"));
const ByDoctor = lazy(() => import("@/pages/auth/register/by-doctor"));
const GeneralDashboardStats = lazy(
  () => import("@/pages/client-dashboard/general"),
);
const DoctorsPage = lazy(() => import("@/pages/client-dashboard/doctors"));
const DoctorInformationPage = lazy(
  () => import("@/pages/client-dashboard/doctor-info"),
);
const MessagesPage = lazy(() => import("@/pages/client-dashboard/messages"));
const CreditsCardsPage = lazy(
  () => import("@/pages/client-dashboard/credit-cards"),
);
const Documents = lazy(() => import("@/pages/client-dashboard/documents"));
const PrescriptionsPage = lazy(
  () => import("@/pages/client-dashboard/prescriptions"),
);
const PaymentHistoryPage = lazy(
  () => import("@/pages/client-dashboard/payment-history"),
);
const PaymentCallbackPage = lazy(
  () => import("@/pages/client-dashboard/payment-callback"),
);
const TimeSlotManagementPage = lazy(
  () => import("@/pages/client-dashboard/time-slot-management"),
);
const SettingsPage = lazy(() => import("@/pages/client-dashboard/settings"));
const MakeAppointmentPage = lazy(
  () => import("@/pages/client-dashboard/make-appointment"),
);
const AppointmentsPage = lazy(
  () => import("@/pages/client-dashboard/appointments"),
);
const TreatmentDetails = lazy(
  () => import("@/pages/main-landing/pages/treatments/pages/treatment-details"),
);
const TreatmentsByLetter = lazy(
  () =>
    import("@/pages/main-landing/pages/treatments/pages/treatments-by-letter"),
);
const PatientsPage = lazy(() => import("@/pages/client-dashboard/patients"));
const PatientInfoPage = lazy(
  () => import("@/pages/client-dashboard/patient-info"),
);
const FeedbacksPage = lazy(() => import("@/pages/client-dashboard/feedbacks"));
const SettingsAccountPage = lazy(
  () => import("@/pages/client-dashboard/settings/account"),
);
const SettingsAppearancePage = lazy(
  () => import("@/pages/client-dashboard/settings/appearance"),
);
const SettingsNotificationsPage = lazy(
  () => import("@/pages/client-dashboard/settings/notifications"),
);

const Consultation = lazy(
  () => import("@/pages/client-dashboard/consultation"),
);

const SettingsDisplayPage = lazy(
  () => import("@/pages/client-dashboard/settings/display"),
);
const SettingsDevicesPage = lazy(
  () => import("@/pages/client-dashboard/settings/devices"),
);
const Unauthorized = lazy(() => import("@/pages/errors/unauthorized-error"));
const Maintenance = lazy(() => import("@/pages/errors/maintenance-error"));
const ContactsPage = lazy(() => import("@/pages/main-landing/pages/contacts"));
const News = lazy(() => import("@/pages/main-landing/pages/news"));
const NewsDetails = lazy(
  () => import("@/pages/main-landing/pages/news/news-details"),
);
const DoctorsPublicOffer = lazy(
  () => import("@/pages/main-landing/pages/(tems-of-use)/doctors-offer"),
);
const PatientPublicOffer = lazy(
  () => import("@/pages/main-landing/pages/(tems-of-use)/patient-public-offer"),
);
const PrivacyPolicy = lazy(
  () => import("@/pages/main-landing/pages/(tems-of-use)/privacy-policy"),
);
const CompanyRegistration = lazy(
  () => import("@/pages/main-landing/pages/company-registration"),
);

const AdminGeneral = lazy(() => import("@/pages/admin-dashboard/general"));
const Coupons = lazy(() => import("@/pages/admin-dashboard/coupons"));
const ThanksPayment = lazy(
  () => import("@/pages/admin-dashboard/thanks-payment"),
);

export const applicationRoutes: RouteConfig[] = [
  {
    path: "/components-view",
    element: <ComponentsView />,
    roles: ["admin", "doctor", "patient", "guest"],
    layout: "none",
    requiresAuth: false,
  },
  {
    path: "/error/401",
    element: <Unauthorized />,
    roles: ["admin", "doctor", "patient", "guest"],
    layout: "none",

    requiresAuth: false,
  },
  {
    path: "/error/maintenance",
    element: <Maintenance />,
    roles: ["admin", "doctor", "patient", "guest"],
    layout: "none",
    requiresAuth: false,
  },

  // Main Landing Layout Routes
  {
    path: "/",
    element: <MainLanding />,
    roles: ["guest", "admin", "doctor", "patient"],
    requiresAuth: false,
    layout: "main-landing",
  },
  {
    path: "/contacts",
    element: <ContactsPage />,
    roles: ["guest", "admin", "doctor", "patient"],
    layout: "main-landing",
    requiresAuth: false,
  },
  {
    path: "/pharmacies",
    element: <PharmaciesPage />,
    roles: ["guest", "admin", "doctor", "patient"],
    layout: "main-landing",
    requiresAuth: false,
  },
  {
    path: "/pharmacies/:id",
    element: <PharmacyPage />,
    roles: ["guest", "admin", "doctor", "patient"],
    layout: "main-landing",
    requiresAuth: false,
  },
  {
    path: "/specialists",
    element: <Specialists />,
    roles: ["guest", "admin", "doctor", "patient"],
    layout: "main-landing",
    requiresAuth: false,
  },
  {
    path: "/symptoms",
    element: <Symptoms />,
    roles: ["guest", "admin", "doctor", "patient"],
    layout: "main-landing",
    requiresAuth: false,
  },
  {
    path: "/symptoms/letter/:letter",
    element: <SymptomsByLetter />,
    roles: ["guest", "admin", "doctor", "patient"],
    layout: "main-landing",
    requiresAuth: false,
  },
  {
    path: "/symptoms/:id",
    element: <SymptomDetails />,
    roles: ["guest", "admin", "doctor", "patient"],
    layout: "main-landing",
    requiresAuth: false,
  },
  {
    path: "/symptoms/:id/page/:page",
    element: <SymptomsPaginated />,
    roles: ["guest", "admin", "doctor", "patient"],
    layout: "main-landing",
    requiresAuth: false,
  },
  {
    path: "/clinics",
    element: <Clinics />,
    roles: ["guest", "admin", "doctor", "patient"],
    layout: "main-landing",
    requiresAuth: false,
  },
  {
    path: "/clinics/:id",
    element: <ClinicsDetails />,
    roles: ["guest", "admin", "doctor", "patient"],
    layout: "main-landing",
  },
  {
    path: "/treatments",
    element: <Treatments />,
    roles: ["guest", "admin", "doctor", "patient"],
    layout: "main-landing",
    isComingSoon: false,
    requiresAuth: false,
  },
  {
    path: "/treatments/letter/:letter",
    element: <TreatmentsByLetter />,
    roles: ["guest", "admin", "doctor", "patient"],
    layout: "main-landing",
    requiresAuth: false,
  },
  {
    path: "/treatments/:slug",
    element: <TreatmentDetails />,
    roles: ["guest", "admin", "doctor", "patient"],
    layout: "main-landing",
    requiresAuth: false,
  },
  {
    path: "/medicines",
    element: <Drugs />,
    roles: ["guest", "admin", "doctor", "patient"],
    layout: "main-landing",
    requiresAuth: false,
  },
  {
    path: "/medicines/:slug",
    element: <DrugsDetails />,
    roles: ["guest", "admin", "doctor", "patient"],
    layout: "main-landing",
    requiresAuth: false,
  },
  {
    path: "/medicine/:category/:drugId",
    element: <ProductDrugDetailPage />,
    roles: ["guest", "admin", "doctor", "patient"],
    layout: "main-landing",
    requiresAuth: false,
  },
  {
    path: "/news",
    element: <News />,
    roles: ["guest", "admin", "doctor", "patient"],
    layout: "main-landing",
    requiresAuth: false,
    isComingSoon: true,
  },
  {
    path: "/news/:id",
    element: <NewsDetails />,
    roles: ["guest", "admin", "doctor", "patient"],
    layout: "main-landing",
    isComingSoon: true,
  },
  {
    path: "/company-registration",
    element: <CompanyRegistration />,
    roles: ["guest", "admin", "doctor", "patient"],
    layout: "main-landing",
    requiresAuth: false,
    isComingSoon: false,
  },
  {
    path: "/specialists/:id",
    element: <SpecialistsAccountPage />,
    roles: ["guest", "admin", "doctor", "patient"],
    layout: "main-landing",
    requiresAuth: false,
  },
  {
    path: "/terms-of-use/doctors-public-offer",
    element: <DoctorsPublicOffer />,
    roles: ["guest", "admin", "doctor", "patient"],
    layout: "main-landing",
    requiresAuth: false,
  },
  {
    path: "/terms-of-use/patient-public-offer",
    element: <PatientPublicOffer />,
    roles: ["guest", "admin", "doctor", "patient"],
    layout: "main-landing",
    requiresAuth: false,
  },
  {
    path: "/terms-of-use/privacy-policy",
    element: <PrivacyPolicy />,
    roles: ["guest", "admin", "doctor", "patient"],
    layout: "main-landing",
    requiresAuth: false,
  },

  // Auth routes - accessible to all unauthenticated users
  {
    path: "/auth/login",
    element: <LoginPage />,
    roles: ["guest", "doctor", "patient"],
    requiresAuth: false,
    layout: "auth",
  },
  {
    path: "/auth/sign-up",
    element: <SignUpPage />,
    roles: ["guest", "doctor", "patient"],
    requiresAuth: false,
    layout: "auth",
  },
  {
    path: "/auth/verify-sms",
    element: <VerfyOtp />,
    roles: ["guest", "doctor", "patient"],
    requiresAuth: false,
    layout: "auth",
  },
  {
    path: "/auth/by-doctor",
    element: <ByDoctor />,
    roles: ["guest", "doctor", "patient"],
    requiresAuth: false,
    layout: "auth",
  },

  {
    path: "/auth/admin-login",
    element: <AdminLoginPage />,
    roles: ["admin", "doctor", "guest", "patient"],
    requiresAuth: false,
    layout: "auth",
  },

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
    path: "/dashboard/appointments",
    element: <AppointmentsPage />,
    roles: ["admin", "patient"],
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
    roles: ["patient", "admin", "doctor"],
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
    path: "/dashboard/general/time-slot-management",
    element: <TimeSlotManagementPage />,
    roles: ["doctor", "admin"],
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

  {
    path: "/doctor/consultation",
    element: <Consultation />,
    roles: ["doctor", "admin", "patient"],
    requiresAuth: true,
    layout: "dashboard",
  },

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
        roles: ["admin", "doctor", "patient", "guest"],
        requiresAuth: true,
        index: true,
      },
      {
        path: "account",
        element: <SettingsAccountPage />,
        roles: ["admin", "doctor", "patient", "guest"],
        requiresAuth: true,
      },
      {
        path: "appearance",
        element: <SettingsAppearancePage />,
        roles: ["admin", "doctor", "patient", "guest"],
        requiresAuth: true,
      },
      {
        path: "notifications",
        element: <SettingsNotificationsPage />,
        requiresAuth: true,
        roles: ["admin", "doctor", "patient", "guest"],
      },
      {
        path: "display",
        element: <SettingsDisplayPage />,
        requiresAuth: true,
        roles: ["admin"],
        isComingSoon: true,
      },
      {
        path: "devices",
        element: <SettingsDevicesPage />,
        requiresAuth: true,
        roles: ["admin", "doctor", "patient", "guest"],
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

  // Web admin routes
  {
    path: "/web-admin",
    element: <AdminGeneral />,
    roles: ["admin"],
    requiresAuth: true,
    layout: "dashboard",
  },

  {
    path: "/web-admin/coupons",
    element: <Coupons />,
    roles: ["admin"],
    requiresAuth: true,
    layout: "dashboard",
  },

  {
    path: "/web-admin/thanks-payment",
    element: <ThanksPayment />,
    roles: ["admin"],
    requiresAuth: true,
    layout: "dashboard",
  },
];
