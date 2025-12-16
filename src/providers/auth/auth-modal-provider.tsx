import { useEffect, useState } from "react";
import { AuthModal } from "@/components/auth-require/auth-dialog";
import { useAuthStore } from "@/stores/auth-store";

const AUTH_MODAL_SHOWN_KEY = "authModalShown";

interface AuthModalProviderProps {
	children: React.ReactNode;
}

export const AuthModalProvider = ({ children }: AuthModalProviderProps) => {
	const {
		auth: { isAuthenticated },
	} = useAuthStore();
	const [showAuthModal, setShowAuthModal] = useState(false);
	const [hasShownForSession, setHasShownForSession] = useState(false);

	useEffect(() => {
		const hasBeenShown = localStorage.getItem(AUTH_MODAL_SHOWN_KEY) === "true";

		if (!isAuthenticated && !hasBeenShown && !hasShownForSession) {
			const timer = setTimeout(() => {
				setShowAuthModal(true);
				setHasShownForSession(true);
				localStorage.setItem(AUTH_MODAL_SHOWN_KEY, "true");
			}, 1000);

			return () => clearTimeout(timer);
		}

		if (isAuthenticated && showAuthModal) {
			setShowAuthModal(false);
			localStorage.removeItem(AUTH_MODAL_SHOWN_KEY);
		}
	}, [isAuthenticated, showAuthModal, hasShownForSession]);

	const handleClose = () => {
		setShowAuthModal(false);
		localStorage.setItem(AUTH_MODAL_SHOWN_KEY, "true");
	};

	return (
		<>
			{children}
			<AuthModal open={showAuthModal} onOpenChange={handleClose} />
		</>
	);
};
