import { useTranslation } from "react-i18next";
import GoogleIcon from "@/components/icons/brand-icons/google";
import { Button } from "@/components/ui/button";

const WithGoogle = () => {
	const { t } = useTranslation();
	return (
		<Button
			variant={"outline"}
			size={"xl"}
			className="!bg-background rounded-xl text-foreground text-base font-medium w-full"
		>
			<GoogleIcon width={24} height={24} /> {t("auth.login.loginWithGoogle")}
		</Button>
	);
};

export default WithGoogle;
