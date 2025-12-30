// import { useCallback } from "react";
import { useGoogleLogin } from "@react-oauth/google";
import { useTranslation } from "react-i18next";
import GoogleIcon from "@/components/icons/brand-icons/google";
import { Button } from "@/components/ui/button";
import { AuthProvider } from "@/services/auth/providers";

const { useLoginWithGoogleProvider } = new AuthProvider();

const WithGoogle = () => {
	const { t } = useTranslation();

	const { mutateAsync } = useLoginWithGoogleProvider();

	const login = useGoogleLogin({
		flow: "implicit",
		onSuccess: (tokenResponse) => {
			const idToken = tokenResponse.access_token;
			console.log(tokenResponse);

			if (idToken) {
				mutateAsync({
					idToken,
					provider: "google",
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
		>
			<GoogleIcon width={24} height={24} /> {t("auth.login.loginWithGoogle")}
		</Button>
	);
};

export default WithGoogle;
