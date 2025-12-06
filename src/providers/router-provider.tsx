import { Route, BrowserRouter as Router, Routes } from "react-router-dom";

import DashboardLayout from "@/components/layout/main-dashboard";
import { SuspenseLayout } from "@/providers/suspense-layout";
// import { PrivateRoute } from "@/routes/private-route";
import { PublicRoute } from "@/routes/public-route";
import { lazy } from "react";
import { ErrorBoundaryLayout } from "./error-boundary-layout";
import MainLandingLayout from "@/components/layout/main-landing";

const DashboardPage = lazy(() => import("@/pages/dashboard"));
const LoginPage = lazy(() => import("@/pages/auth/login"));
const MainLanding = lazy(() => import("@/pages/main-landing"));
import UiPart from '@/pages/components/ui-part';
import FormPart from '@/pages/components/form-part';

export function RouterProvider() {
  return (
    <Router>
      <Routes>
        <Route element={<ErrorBoundaryLayout />}>
          <Route element={<SuspenseLayout />}>
            <Route element={<PublicRoute />}>
              <Route path="/auth/login" element={<LoginPage />} />
			  <Route path="/ui-components" element={<UiPart />}></Route>
			  <Route path="/form-components" element={<FormPart />}></Route>
            </Route>
            <Route element={<MainLandingLayout />}>
              <Route path="/" element={<MainLanding />} />
            </Route>

            {/* <Route element={<PrivateRoute allowedRoles={[]} />}> */}
              <Route element={<DashboardLayout />}>
                <Route path="/dashboard" element={<DashboardPage />} />
              </Route>
            {/* </Route> */}
          </Route>
        </Route>
      </Routes>
    </Router>
  );
}
