import { Navigate, Outlet } from "react-router-dom";
import { getAuthToken } from "@/utils/token-service";

export function PublicRoute() {
  const token = getAuthToken();
  return token ? <Navigate to="/" replace /> : <Outlet />;
}
