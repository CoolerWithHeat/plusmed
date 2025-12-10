/** @format */

import { lazy } from "react";
import { Route, BrowserRouter as Router, Routes } from "react-router-dom";
import DashboardLayout from "@/components/layout/main-dashboard";
import MainLandingLayout from "@/components/layout/main-landing";
import GeneralDashboardStats from "@/pages/dashboard/general";
import { SuspenseLayout } from "@/providers/suspense-layout";
import { ErrorBoundaryLayout } from "./error-boundary-layout";
import AllSpecialists from "@/pages/main-landing/_components/all-specialists";

const DashboardPage = lazy(() => import("@/pages/dashboard"));
const LoginPage = lazy(() => import("@/pages/auth/login"));
const MainLanding = lazy(() => import("@/pages/main-landing"));
const CreditsCardsPage = lazy(() => import("@/pages/dashboard/credit-cards"));
const MakeAppointmentPage = lazy(
  () => import("@/pages/dashboard/make-appointment")
);
const PaymentHistoryPage = lazy(
  () => import("@/pages/dashboard/payment-history")
);
const RecordsPage = lazy(() => import("@/pages/dashboard/records"));
const VisitsPage = lazy(() => import("@/pages/dashboard/visits"));
const Documents = lazy(() => import("@/pages/dashboard/documents-sidebar"));
const PrescriptionsPage = lazy(() => import("@/pages/dashboard/prescriptions"));
const SettingsSidebarPage = lazy(
  () => import("@/pages/dashboard/settings-sidebar")
);
const ComponentsView = lazy(() => import("@/pages/components/view"));
const UserProfile = lazy(() => import("@/pages/user-profile"));

export function RouterProvider() {
  return (
    <Router>
      <Routes>
        <Route element={<ErrorBoundaryLayout />}>
          <Route element={<SuspenseLayout />}>
            <Route path='/auth/login' element={<LoginPage />} />
            <Route element={<MainLandingLayout />}>
              <Route path='/' element={<MainLanding />} />
              <Route path='/profile' element={<UserProfile />} />
            </Route>
            <Route path='/components-view' element={<ComponentsView />} />
            <Route path='/all-specialists' element={<AllSpecialists />} />

            {/* <Route element={<PrivateRoute allowedRoles={[]} />}> */}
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
              <Route path='/payment-history' element={<PaymentHistoryPage />} />
              <Route path='/records' element={<RecordsPage />} />
              <Route path='/documents' element={<Documents />} />
              <Route path='/visits' element={<VisitsPage />} />
              <Route path='/prescriptions' element={<PrescriptionsPage />} />
              <Route
                path='/settings-sidebar'
                element={<SettingsSidebarPage />}
              />
              {/* </Route> */}
            </Route>
          </Route>
        </Route>
      </Routes>
    </Router>
  );
}
