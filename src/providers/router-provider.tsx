import ScrollToTop from "@/components/scroll-to-top";
import NotFoundError from "@/pages/errors/not-found-error";
import { ErrorBoundaryLayout } from "@/providers/error-boundary-layout";
import { SuspenseLayout } from "@/providers/suspense-layout";
import { applicationRoutes } from "@/routes/routes";
import { useAuthStore } from "@/stores/auth-store";
import { renderRoutes } from "@/utils/auth/route-renderer";
import { checkingRoutesByRoute } from "@/utils/checking-route-by-role";
import { useEffect, useMemo } from "react";
import { Route, Routes } from "react-router-dom";
import type { UserRole } from "../config/configure-route";
import { ClientFetcherEnum } from "../enums/client-fetcher-type";
import { AuthCheck } from "../services/auth/check";
import { useFetchUserInfo } from "../hooks/user-info/use-fetch-user-info";
import { FullScreenLoader } from "../components/loader";

const { useCheck } = new AuthCheck();

export function RouterProvider() {
  const {
    auth: { accessToken, user },
  } = useAuthStore();

  const { mutateAsync: checkDeviceStatus } = useCheck();
  const { isLoading } = useFetchUserInfo();

  useEffect(() => {
    if (accessToken) {
      checkDeviceStatus({
        platform: ClientFetcherEnum.web,
        userAgent: window.navigator.userAgent,
      });
    }
  }, [user, accessToken]);

  const filteredRoutes = useMemo(() => {
    const accessByRole = checkingRoutesByRoute(
      applicationRoutes,
      user?.role as UserRole,
    );
    return renderRoutes(accessByRole);
  }, [user, applicationRoutes]);

  if (isLoading) {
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
