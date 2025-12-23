import { ContentSection } from '../_components/content-section'
import { AccountForm } from './account-form'
import { useTranslation } from "react-i18next";

export default function SettingsAccount() {
   const { t } = useTranslation();
  return (
    <ContentSection
      title={t("dashboard.linkedDevices.account.title")}
      desc={t("dashboard.linkedDevices.account.desc")}
    >
      <AccountForm />
    </ContentSection>
  )
} 