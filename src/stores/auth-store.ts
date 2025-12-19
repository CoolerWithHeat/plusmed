import { create } from "zustand";
import type { UserInfo } from "@/types/auth-user";
import { getAuthToken, removeAuthToken } from "@/utils/token-service";

interface AuthState {
    auth: {
        user: UserInfo | null;
        setUser: (user: UserInfo | null) => void;
        accessToken: string | null;  // Allow null here
        setAccessToken: (accessToken: string) => void;
        resetAccessToken: () => void;
        reset: () => void;
        isAuthenticated: boolean;
        setIsAuthenticated: (isAuthenticated: boolean) => void;
    };
}
export const useAuthStore = create<AuthState>()((set) => {
<<<<<<< HEAD
	const cookieState = getAuthToken();
	const initToken = cookieState || "";
=======
	const initToken = getAuthToken();
>>>>>>> 5f8f36ed9abec90b897ac684289588e0d58fa5fb
	return {
		auth: {
			isAuthenticated: false,
			setIsAuthenticated: (isAuthenticated) =>
				set((state) => ({ ...state, auth: { ...state.auth, isAuthenticated } })),
			user: null,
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
