import { useAuthStore } from "@/stores/auth-store";
import {
    removeAuthToken,
    removeChatMessengerCaches,
    removeRefreshToken,
} from "./token-service";

/**
 * Centralized logout function that handles token cleanup, store reset, and navigation
 * Can be called from components or axios interceptors
 */
export const performLogout = (shouldClearCache = false) => {
	// Get auth store
	const { auth } = useAuthStore.getState();

	// Clear auth store state
	auth.reset();
	auth.setIsAuthenticated(false);

	// Clear all auth tokens
	removeAuthToken();
	removeRefreshToken();

	// Clear chat messenger cache if needed
	if (shouldClearCache || auth.isDeviceDeleted) {
		removeChatMessengerCaches();
	}

	// Navigate to login page
	window.location.href = "/auth/login";
};
