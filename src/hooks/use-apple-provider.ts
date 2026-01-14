import { useCallback, useEffect, useState } from "react";
import { loadAppleScript } from "@/utils/apple";
import type { AppleAuthResponse } from "@/types/apple-id.d";

interface UseAppleAuthProps {
	clientId: string;
	redirectURI?: string;
}

interface AppleSignInResult {
	idToken: string;
	authCode: string;
	user?: {
		email?: string;
		name?: {
			firstName?: string;
			lastName?: string;
		};
	};
}

export const useAppleAuth = ({ clientId, redirectURI }: UseAppleAuthProps) => {
	const [isLoading, setIsLoading] = useState(false);
	const [isReady, setIsReady] = useState(false);
	const [error, setError] = useState<string | null>(null);

	useEffect(() => {
		const initAppleAuth = async () => {
			try {
				await loadAppleScript();

				window.AppleID.auth.init({
					clientId,
					scope: "name email",
					redirectURI: redirectURI || window.location.origin,
					usePopup: true,
				});

				setIsReady(true);
			} catch (err) {
				console.error("Failed to initialize Apple Sign-In:", err);
				setError("Failed to initialize Apple Sign-In");
			}
		};

		if (clientId) {
			initAppleAuth();
		}
	}, [clientId, redirectURI]);

	const signIn = useCallback(async (): Promise<AppleSignInResult | null> => {
		if (!isReady) {
			setError("Apple Sign-In is not ready yet");
			return null;
		}

		setIsLoading(true);
		setError(null);

		try {
			const response: AppleAuthResponse = await window.AppleID.auth.signIn();

			const { authorization, user } = response;

			return {
				idToken: authorization.id_token,
				authCode: authorization.code,
				user: user
					? {
							email: user.email,
							name: user.name
								? {
										firstName: user.name.firstName,
										lastName: user.name.lastName,
									}
								: undefined,
						}
					: undefined,
			};
		} catch (err: unknown) {
			if (
				err &&
				typeof err === "object" &&
				"error" in err &&
				(err as { error: string }).error === "popup_closed_by_user"
			) {
				console.log("User cancelled Apple Sign-In");
				setError(null);
				return null;
			}

			console.error("Apple Sign-In failed:", err);
			setError(
				err instanceof Error ? err.message : "Apple Sign-In failed",
			);
			return null;
		} finally {
			setIsLoading(false);
		}
	}, [isReady]);

	return {
		signIn,
		isLoading,
		isReady,
		error,
	};
};
