/** @format */

import { lazy } from "react";
import { Route, BrowserRouter as Router, Routes } from "react-router-dom";
import DashboardLayout from "@/components/layout/main-dashboard";
import MainLandingLayout from "@/components/layout/main-landing";
import { SuspenseLayout } from "@/providers/suspense-layout";
import { PrivateRoute } from "@/routes/private-route";
import { ErrorBoundaryLayout } from "./error-boundary-layout";
import Chat from "@/feature/chat-app";

const DashboardPage = lazy(() => import("@/pages/dashboard"));
const VerfyOtp = lazy(() => import("@/pages/auth/verfy-otp"));
const SignUpPage = lazy(() => import("@/pages/auth/register"));
const LoginPage = lazy(() => import("@/pages/auth/login"));
const MainLanding = lazy(() => import("@/pages/main-landing"));
const CreditsCardsPage = lazy(() => import("@/pages/dashboard/credit-cards"));
const ByDoctor = lazy(() => import("@/pages/auth/register/by-doctor"));
const MakeAppointmentPage = lazy(
  () => import("@/pages/dashboard/make-appointment")
);
const PaymentHistoryPage = lazy(
  () => import("@/pages/dashboard/payment-history")
);
const AuthLayout = lazy(() => import("@/components/layout/auth"));
const LoginSMS = lazy(() => import("@/pages/auth/verfy-otp"));
const RecordsPage = lazy(() => import("@/pages/dashboard/records"));
const VisitsPage = lazy(() => import("@/pages/dashboard/visits"));
const Documents = lazy(() => import("@/pages/dashboard/documents-sidebar"));
const PrescriptionsPage = lazy(() => import("@/pages/dashboard/prescriptions"));
const SettingsPage = lazy(() => import("@/pages/dashboard/settings"));
const ComponentsView = lazy(() => import("@/pages/components/view"));
const Specialists = lazy(
  () => import("@/pages/main-landing/pages/specialists")
);
const GeneralDashboardStats = lazy(() => import("@/pages/dashboard/general"));
const PharmaciesPage = lazy(
  () => import("@/pages/main-landing/pages/pharmacies")
);
const PharmacyPage = lazy(
  () => import("@/pages/main-landing/pages/pharmacies/pharmacy-details")
);

const SpecialistsAccountPage = lazy(
  () => import("@/pages/main-landing/pages/specialist-profile")
);

const Clinics = lazy(() => import("@/pages/main-landing/pages/clinics"));

const PatientPublicOffer = lazy(
  () => import("@/pages/main-landing/pages/(tems-of-use)/patient-public-offer")
);

const DoctorPublicOffer = lazy(
  () => import("@/pages/main-landing/pages/(tems-of-use)/doctors-offer")
);
const PrivacyPolicy = lazy(
  () => import("@/pages/main-landing/pages/(tems-of-use)/privacy-policy")
);

const NotFound = lazy(() => import("@/pages/errors/not-found-error"));
const Unauthorized = lazy(() => import("@/pages/errors/unauthorized-error"));
const Maintenance = lazy(() => import("@/pages/errors/maintenance-error"));

export function RouterProvider() {
  return (
    <Router>
      <Routes>
        <Route element={<ErrorBoundaryLayout />}>
          <Route element={<SuspenseLayout />}>
            <Route path='/error/404' element={<NotFound />} />
            <Route path='/error/401' element={<Unauthorized />} />
            <Route path='/error/maintenance' element={<Maintenance />} />

            <Route element={<MainLandingLayout />}>
              <Route path='/' element={<MainLanding />} />
              <Route path='/pharmacies' element={<PharmaciesPage />} />
              <Route path='/pharmacies/:id' element={<PharmacyPage />} />
              <Route path='/specialists' element={<Specialists />} />
              <Route path='/clinics' element={<Clinics />} />
              <Route path='/components-view' element={<ComponentsView />} />

              <Route
                path='/specialists/:id'
                element={<SpecialistsAccountPage />}
              />
              <Route path='/doctor/messenger' element={<Chat />} />

              <Route
                path='/terms-of-use/docstors-public-offer'
                element={<DoctorPublicOffer />}
              />
              <Route
                path='/terms-of-use/patient-public-offer'
                element={<PatientPublicOffer />}
              />
              <Route
                path='/terms-of-use/privacy-policy'
                element={<PrivacyPolicy />}
              />
            </Route>
            {/* Register layout */}
            <Route element={<AuthLayout />}>
              <Route path='/auth/login' element={<LoginPage />} />
              <Route path='/auth/login-sms' element={<LoginSMS />} />
              <Route path='/auth/sign-up' element={<SignUpPage />} />
              <Route path='/auth/verfy-sms' element={<VerfyOtp />} />
              <Route path='/auth/by-doctor' element={<ByDoctor />} />
            </Route>

            <Route element={<PrivateRoute allowedRoles={[]} />}>
              <Route element={<DashboardLayout />}>
                <Route path='/dashboard' element={<DashboardPage />} />
                <Route
                  path='/dashboard/general'
                  element={<GeneralDashboardStats />}
                />
                <Route
                  path='/dashboard/credits-cards'
                  element={<CreditsCardsPage />}
                />
                <Route
                  path='/dashboard/make-appointment'
                  element={<MakeAppointmentPage />}
                />
                <Route
                  path='/dashboard/payment-history'
                  element={<PaymentHistoryPage />}
                />
                <Route path='/dashboard/records' element={<RecordsPage />} />
                <Route path='/dashboard/documents' element={<Documents />} />
                <Route path='/dashboard/visits' element={<VisitsPage />} />
                <Route
                  path='/dashboard/prescriptions'
                  element={<PrescriptionsPage />}
                />
                <Route path='/dashboard/settings' element={<SettingsPage />} />
              </Route>
            </Route>

            <Route element={<PrivateRoute allowedRoles={[]} />}>
              <Route element={<DashboardLayout />}>
                <Route path='/dashboard' element={<DashboardPage />} />
                <Route
                  path='/dashboard/general'
                  element={<GeneralDashboardStats />}
                />
                <Route path='/credits-cards' element={<CreditsCardsPage />} />
                <Route
                  path='/make-appointment'
                  element={<MakeAppointmentPage />}
                />
                <Route
                  path='/payment-history'
                  element={<PaymentHistoryPage />}
                />
                <Route path='/records' element={<RecordsPage />} />
                <Route path='/documents' element={<Documents />} />
                <Route path='/visits' element={<VisitsPage />} />
                <Route path='/prescriptions' element={<PrescriptionsPage />} />
                <Route path='/settings' element={<SettingsPage />} />
              </Route>
            </Route>

            <Route path='*' element={<NotFound />} />
          </Route>
        </Route>
      </Routes>
    </Router>
  );
}
