import { useTranslation } from "react-i18next";
import { ContentSection } from "../_components/content-section";
import { AccountForm } from "./account-form";
import { HealthForm } from "./health-form";

export default function SettingsAccount() {
	const { t } = useTranslation();
	return (
		<ContentSection
			title={t("dashboard.linkedDevices.account.title")}
			desc={t("dashboard.linkedDevices.account.desc")}
		>
			<div className="space-y-5">
				<AccountForm />
				<HealthForm />
			</div>
		</ContentSection>
	);
}
