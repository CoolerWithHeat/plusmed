import { create } from "zustand";
import type { UserInfo } from "@/types/auth-user";
import { getAuthToken, removeAuthToken } from "@/utils/token-service";
import { TempRegisteredUserStorage } from "@/services/auth/registration/temp-registered-user.storage";

interface AuthState {
	auth: {
		user: UserInfo | null;
		setUser: (user: UserInfo | null) => void;
		accessToken: string | null;
		setAccessToken: (accessToken: string) => void;
		resetAccessToken: () => void;
		reset: () => void;
		isAuthenticated: boolean | null;
		setIsAuthenticated: (isAuthenticated: boolean) => void;
	};
}

const { getUserInfo } = new TempRegisteredUserStorage();

export const useAuthStore = create<AuthState>()((set) => {
	const initToken = getAuthToken();
	const loggedUser = getUserInfo();

	return {
		auth: {
			isAuthenticated: !!initToken,
			setIsAuthenticated: (isAuthenticated) =>
				set((state) => ({ ...state, auth: { ...state.auth, isAuthenticated } })),
			user: loggedUser,
			setUser: (user) =>
				set((state) => ({ ...state, auth: { ...state.auth, user } })),
			accessToken: initToken,
			setAccessToken: (accessToken) =>
				set((state) => {
					return { ...state, auth: { ...state.auth, accessToken } };
				}),
			resetAccessToken: () =>
				set((state) => {
					removeAuthToken();
					return { ...state, auth: { ...state.auth, accessToken: "" } };
				}),
			reset: () =>
				set((state) => {
					return {
						...state,
						auth: { ...state.auth, user: null, accessToken: "" },
					};
				}),
		},
	};
});
