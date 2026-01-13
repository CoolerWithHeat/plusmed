import { useAuthStore } from "@/stores/auth-store";
import {
    removeAuthToken,
    removeChatMessengerCaches,
    removeRefreshToken,
} from "./token-service";

export const performLogout = (shouldClearCache = false) => {
	const { auth } = useAuthStore.getState();

	auth.reset();
	auth.setIsAuthenticated(false);

	removeAuthToken();
	removeRefreshToken();

	if (shouldClearCache || auth.isDeviceDeleted) {
		removeChatMessengerCaches();
	}

	window.location.href = "/auth/login";
};
