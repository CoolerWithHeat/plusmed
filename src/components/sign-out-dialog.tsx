import { useTranslation } from "react-i18next";
import { useNavigate } from "react-router-dom";
import { useAuthStore } from "@/stores/auth-store";
import {
	removeAuthToken,
	removeChatMessengerCaches,
	removeRefreshToken,
} from "@/utils/token-service";
import { ConfirmDialog } from "./confirm-dialog";

interface SignOutDialogProps {
	open: boolean;
	onOpenChange: (open: boolean) => void;
}

export function SignOutDialog({ open, onOpenChange }: SignOutDialogProps) {
	const { t } = useTranslation();
	const navigate = useNavigate();
	const { auth } = useAuthStore();

	const handleSignOut = () => {
		// Clear auth store state
		auth.reset();
		auth.setIsAuthenticated(false);

		// Clear all auth tokens
		removeAuthToken();
		removeRefreshToken();

		// Clear user info from localStorage
		localStorage.removeItem("logined_user");
		localStorage.removeItem("tempRegistredUser");

		// Navigate to login page
		navigate("/auth/login", { replace: true });

		if (auth.isDeviceDeleted) {
			removeChatMessengerCaches();
		}
	};

	return (
		<ConfirmDialog
			open={open}
			onOpenChange={onOpenChange}
			title={t("signOutDialog.title")}
			desc={t("signOutDialog.description")}
			confirmText={t("common.signOut")}
			handleConfirm={handleSignOut}
			className="sm:max-w-sm"
			cancelBtnText={t("common.cancel")}
		/>
	);
}
