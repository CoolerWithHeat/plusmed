import type { UserRole } from "@/config/configure-route";
import { useAuthStore } from "@/stores/auth-store";

export function useUserRole(): UserRole | undefined {
	const {
		auth: { user },
	} = useAuthStore();

	return user?.role || "doctor";
}
