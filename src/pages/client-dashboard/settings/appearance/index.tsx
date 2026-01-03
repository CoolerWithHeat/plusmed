import { useTranslation } from "react-i18next";
import { ContentSection } from "../_components/content-section";
import { AppearanceForm } from "./appearance-form";

export default function SettingsAppearance() {
	const { t } = useTranslation();
	return (
		<ContentSection
			title={t("dashboard.linkedDevices.appearance.title")}
			desc={t("dashboard.linkedDevices.appearance.desc")}
		>
			<AppearanceForm />
		</ContentSection>
	);
}
