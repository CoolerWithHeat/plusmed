import { getAuthToken } from "@/utils/token-service";
import { Navigate, Outlet } from "react-router-dom";

export function PublicRoute() {
	const token = getAuthToken();
	return token ? <Navigate to="/" replace /> : <Outlet />;
}
