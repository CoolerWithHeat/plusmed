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
				<h1 className="text-2xl leading-tight font-bold">Coming Soon!</h1>
				<p className="text-muted-foreground text-center text-sm">
					This page has not been created yet. <br />
					Stay tuned though!
				</p>
				<Button variant="outline" onClick={() => navigate(-1)}>
					{t("errors.notFound.goBack")}
				</Button>
			</div>
		</div>
	);
}
