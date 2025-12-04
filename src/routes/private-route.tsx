import { Navigate, Outlet } from 'react-router-dom';
import { getAuthToken } from '../utils/token-service';

interface Props {
	readonly allowedRoles: ReadonlyArray<string>;
}

export function PrivateRoute(props: Props) {
	const { allowedRoles } = props;
	const token = getAuthToken();
	const user = token ? JSON.parse(localStorage.getItem('user') || '{}') : {};
	const isAllowedRole =
		allowedRoles.length === 0 || allowedRoles.includes(user.role);

	if (!token) return <Navigate to="/login" replace />;

	if (!user || !isAllowedRole) {
		return <Navigate to="*" replace />;
	}

	return <Outlet />;
}