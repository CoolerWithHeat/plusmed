import { useAuthStore } from "@/stores/auth-store";
import { useTranslation } from "react-i18next";
import { ContentSection } from "../_components/content-section";
import AccountRemovalPanel from "../devices/delete_account";
import { DoctorAccountForm } from "./_doctor/account-form";
import { DoctorHealthForm } from "./_doctor/health-form";
import { PatientAccountForm } from "./_patient/account-form";
import { PatientHealthForm } from "./_patient/health-form";

export default function SettingsAccount() {
  const { t } = useTranslation();
  const {
    auth: { user },
  } = useAuthStore();
  return (
    <ContentSection
      title={t("dashboard.linkedDevices.account.title")}
      desc={t("dashboard.linkedDevices.account.desc")}
    >
      <div className="space-y-5">
        {user?.role === "doctor" && (
          <>
            <DoctorAccountForm />
            <DoctorHealthForm />
            <AccountRemovalPanel userRole="doctor" />
          </>
        )}
        {user?.role === "patient" && (
          <>
            <PatientAccountForm />
            <PatientHealthForm />
            <AccountRemovalPanel userRole="patient" />
          </>
        )}
      </div>
    </ContentSection>
  );
}
