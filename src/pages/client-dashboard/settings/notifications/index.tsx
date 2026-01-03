import { useTranslation } from "react-i18next";
import { ContentSection } from "../_components/content-section";
import { NotificationsForm } from "./notifications-form";

export default function SettingsNotifications() {
	const { t } = useTranslation();
	return (
		<ContentSection
			title={t("dashboard.linkedDevices.notifications.notifications")}
			desc={t("dashboard.linkedDevices.notifications.notificationsDesc")}
		>
			<NotificationsForm />
		</ContentSection>
	);
}
