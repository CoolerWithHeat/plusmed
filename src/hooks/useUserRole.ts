import type { UserRole } from "@/config/configure-route";
import { useAuthStore } from "@/stores/auth-store";

export function useUserRole(): UserRole | undefined {
	const {
		auth: { user, isAuthenticated },
	} = useAuthStore();

	if (!isAuthenticated || !user) {
		return "guest";
	}

	return "admin";
}
