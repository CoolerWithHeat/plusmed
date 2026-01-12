import { Telescope } from "lucide-react";
import { useTranslation } from "react-i18next";
import { useNavigate } from "react-router-dom";
import { Button } from "./ui/button";

export function ComingSoon() {
	const navigate = useNavigate();
	const { t } = useTranslation();

	return (
		<div className="h-screen w-full flex items-center justify-center">
			<div className="m-auto flex h-full w-full flex-col items-center justify-center gap-6">
				<Telescope size={40} />
				<h1 className="text-2xl leading-tight font-bold">
					{t("auth.errors.coming_soon.title")}
				</h1>
				<p className="text-muted-foreground text-center text-sm">
					{t("auth.errors.coming_soon.description")} <br />
					{t("auth.errors.coming_soon.stay-tuned")}
				</p>
				<Button variant="outline" onClick={() => navigate(-1)}>
					{t("auth.errors.coming_soon.goBack")}
				</Button>
			</div>
		</div>
	);
}
