import { create } from "zustand";
import { TempRegisteredUserStorage } from "@/services/auth/registration/temp-registered-user.storage";
import type { UserInfo } from "@/types/auth-user";
import { getAuthToken, removeAuthToken } from "@/utils/token-service";

interface AuthState {
	auth: {
		user: UserInfo | null;
		accessToken: string | null;
		isAuthenticated: boolean;
		isDeviceDeleted: boolean;
		setUser: (user: UserInfo | null) => void;
		setAccessToken: (accessToken: string) => void;
		resetAccessToken: () => void;
		setIsAuthenticated: (isAuthenticated: boolean) => void;
		setIsDeviceDeleted: (isDeviceDeleted: boolean) => void;
		reset: () => void;
	};
}

const { getUserInfo } = new TempRegisteredUserStorage();

export const useAuthStore = create<AuthState>()((set) => {
	const initToken = getAuthToken();
	const loggedUser = getUserInfo();

	return {
		auth: {
			user: loggedUser,
			accessToken: initToken,
			isAuthenticated: !!initToken,
			isDeviceDeleted: false,

			setUser: (user) =>
				set((state) => ({
					auth: { ...state.auth, user },
				})),

			setAccessToken: (accessToken) =>
				set((state) => ({
					auth: { ...state.auth, accessToken, isAuthenticated: true },
				})),

			resetAccessToken: () => {
				removeAuthToken();
				set((state) => ({
					auth: { ...state.auth, accessToken: null, isAuthenticated: false },
				}));
			},

			setIsAuthenticated: (isAuthenticated) =>
				set((state) => ({
					auth: { ...state.auth, isAuthenticated },
				})),

			setIsDeviceDeleted: (isDeviceDeleted) =>
				set((state) => ({
					auth: { ...state.auth, isDeviceDeleted },
				})),

			reset: () => {
				removeAuthToken();
				set((state) => ({
					auth: {
						...state.auth,
						user: {
							role: 'guest'
						},
						accessToken: null,
						isAuthenticated: false,
						isDeviceDeleted: false,
					},
				}));
			},
		},
	};
});
