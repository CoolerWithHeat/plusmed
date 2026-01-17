import { useAuthStore } from "@/stores/auth-store";
import {
	removeAuthToken,
	removeChatMessengerCaches,
	removeRefreshToken,
} from "./token-service";
import { TempRegisteredUserStorage } from "@/services/auth/registration/temp-registered-user.storage";

const { removeUserInfo } = new TempRegisteredUserStorage();

export const performLogout = (shouldClearCache = false) => {
	const { auth } = useAuthStore.getState();

	auth.reset();
	auth.setIsAuthenticated(false);
	auth.setUser(null);

	removeAuthToken();
	removeRefreshToken();
	removeUserInfo();

	if (shouldClearCache || auth.isDeviceDeleted) {
		removeChatMessengerCaches();
	}

	window.location.href = "/auth/login";
};
