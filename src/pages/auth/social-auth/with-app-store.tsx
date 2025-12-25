import { useTranslation } from "react-i18next";
import AppleIcon from "@/components/icons/brand-icons/apple-icon";
import { Button } from "@/components/ui/button";
import { AuthProvider } from "@/services/auth/providers";
import { useCallback } from "react";

const { useLoginWithIosProvider } = new AuthProvider()

const WithAppStore = () => {
	const { t } = useTranslation();

	const { mutateAsync } = useLoginWithIosProvider()

	const loginWithGoogle = useCallback(() => {
		mutateAsync({
			idToken: "", provider: "google"
		})
	}, [])

	return (
		<Button
			variant={"outline"}
			size={"xl"}
			className="!bg-background rounded-xl text-foreground text-base font-medium w-full"
			onClick={loginWithGoogle}
		>
			<AppleIcon width={29} height={29} /> {t("auth.login.loginWithApple")}
		</Button>
	);
};

export default WithAppStore;
