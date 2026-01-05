// import { useCallback } from "react";
// import { useAppleAuth } from "@/hooks/use-apple-provider";
import { useGoogleLogin } from "@react-oauth/google";
import { useTranslation } from "react-i18next";
import AppleIcon from "@/components/icons/brand-icons/apple-icon";
import { Button } from "@/components/ui/button";
import { AuthProvider } from "@/services/auth/providers";

const { useLoginWithIosProvider } = new AuthProvider();

const WithAppStore = () => {
	const { t } = useTranslation();

	const { mutateAsync } = useLoginWithIosProvider();

	const login = useGoogleLogin({
		flow: "implicit",
		onSuccess: (tokenResponse) => {
			const idToken = tokenResponse.access_token;

			if (idToken) {
				mutateAsync({
					idToken,
					provider: "apple",
				});
			}
		},
		onError: () => {
			console.log("Google login error");
		},
	});

	return (
		<Button
			variant={"outline"}
			size={"xl"}
			className="!bg-background rounded-xl text-foreground text-base font-medium w-full"
			onClick={() => login()}
			isComingSoon
			disabled
		>
			<AppleIcon width={29} height={29} /> {t("auth.login.loginWithApple")}
		</Button>
	);
};

export default WithAppStore;
