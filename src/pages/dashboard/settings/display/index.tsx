
import { ContentSection } from '../_components/content-section'
import { DisplayForm } from './display-form'
import { useTranslation } from "react-i18next";


export default function SettingsDisplay() {
  		const { t } = useTranslation();

  return (
    <ContentSection
      title={t('dashboard.linkedDevices.displayForm.display')}
      desc={t('dashboard.linkedDevices.displayForm.desc')}
    >
      <DisplayForm />
    </ContentSection>
  )
}
