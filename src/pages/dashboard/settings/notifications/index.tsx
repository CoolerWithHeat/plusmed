import { ContentSection } from '../_components/content-section'
import { NotificationsForm } from './notifications-form'
import { useTranslation } from "react-i18next";

export default function SettingsNotifications() {
  const { t } = useTranslation();
  return (
    <ContentSection
      title={t("dashboard.linkedDevices.notifications.notifications")}
      desc={t("dashboard.linkedDevices.notifications.notificationsDesc")}
    >
      <NotificationsForm />
    </ContentSection>
  )
}