import { useTranslation } from "react-i18next";
import AppleIcon from "@/components/icons/brand-icons/apple-icon";
import { Button } from "@/components/ui/button";

const WithAppStore = () => {
	const { t } = useTranslation();
	return (
		<Button
			variant={"outline"}
			size={"xl"}
			className="!bg-background rounded-xl text-foreground text-base font-medium w-full"
		>
			<AppleIcon width={29} height={29} /> {t("auth.login.loginWithApple")}
		</Button>
	);
};

export default WithAppStore;
