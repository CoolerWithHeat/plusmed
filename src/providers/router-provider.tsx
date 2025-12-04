import { Route, BrowserRouter as Router, Routes } from 'react-router-dom';

import { SuspenseLayout } from '@/providers/suspense-layout';
import LoginPage from '@/pages/auth/login';
import { PrivateRoute } from '@/routes/private-route';
import { PublicRoute } from '@/routes/public-route';
import MainLayout from '../components/layout/main-landing';
import { ErrorBoundaryLayout } from './error-boundary-layout';


export function RouterProvider() {
	return (
		<Router>
			<Routes>
				<Route element={<ErrorBoundaryLayout />}>
					<Route element={<SuspenseLayout />}>
						<Route element={<PublicRoute />}>
							<Route path="/login" element={<LoginPage />} />
						</Route>

						<Route element={<PrivateRoute allowedRoles={['/']} />}>
							<Route element={<MainLayout />}>
								<Route path="/" element={<h1>Salom</h1>} />
							</Route>
						</Route>
					</Route>
				</Route>
			</Routes>
		</Router>
	);
}