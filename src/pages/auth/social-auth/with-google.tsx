import { useTranslation } from "react-i18next";
import GoogleIcon from "@/components/icons/brand-icons/google";
import { Button } from "@/components/ui/button";
import { AuthProvider } from "@/services/auth/providers";
import { useCallback } from "react";
import { getAuthToken } from "@/utils/token-service";

const { useLoginWithGoogleProvider } = new AuthProvider()

const WithGoogle = () => {
	const { t } = useTranslation();

	const { mutateAsync } = useLoginWithGoogleProvider()

	const loginWithGoogle = useCallback(() => {
		const token = getAuthToken()
		console.log(token);

		mutateAsync({
			idToken: token as string, provider: "google"
		})
	}, [])

	return (
		<Button
			variant={"outline"}
			size={"xl"}
			className="!bg-background rounded-xl text-foreground text-base font-medium w-full"
			onClick={loginWithGoogle}
		>
			<GoogleIcon width={24} height={24} /> {t("auth.login.loginWithGoogle")}
		</Button>
	);
};

export default WithGoogle;
