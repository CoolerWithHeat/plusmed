import { create } from "zustand";
import type { UserInfo } from "@/types/auth-user";
import { getAuthToken, removeAuthToken } from "@/utils/token-service";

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
export const useAuthStore = create<AuthState>()((set) => {
	const initToken = getAuthToken();
	
	return {
		auth: {
			isAuthenticated: initToken ? true : false,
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
