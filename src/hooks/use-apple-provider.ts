import { useEffect } from "react";
import { loadAppleScript } from "@/utils/apple";

interface UseAppleAuthProps {
	clientId: string;
}

export const useAppleAuth = ({ clientId }: UseAppleAuthProps) => {
	useEffect(() => {
		loadAppleScript().then(() => {
			window.AppleID.auth.init({
				clientId,
				scope: "name email",
				usePopup: true,
			});
		});
	}, [clientId]);

	const signIn = async (): Promise<string> => {
		const res = await window.AppleID.auth.signIn();
		console.log(res);
		return res.authorization.id_token;
	};

	return { signIn };
};
