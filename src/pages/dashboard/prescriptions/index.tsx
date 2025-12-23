import PageWrapper from "@/components/common/page-wrapper";
import { H4 } from "@/components/typography";
import PrescriptionsAdd from "./_components/prescriptions-add";
import { useTranslation } from "react-i18next";
import AddMedicines from "./_components/add-medicines";

export default function PrescriptionsPage() {
  const { t } = useTranslation();
  return (
    <PageWrapper className="bg-background px-4 rounded-lg space-y-4">
      <div className="flex  justify-between">
        <H4>{t("dashboard.prescriptions.title")}</H4>
        <PrescriptionsAdd />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 xl:grid-cols-4 gap-4">
        <div className="border rounded-lg p-3 space-y-3">
          <div className="flex justify-between items-center">
            <h3 className="text-lg font-semibold">Dr. Klaus Heiss</h3>
           <AddMedicines/>
          </div>
          <div className="space-y-1 flex flex-col">
            <h2 className=" text-primary text-base font-semibold ">
              {t("dashboard.prescriptions.diagnosisTitle")}
            </h2>
            <p className="text-sm text-gray-400">
              {t("dashboard.prescriptions.diagnosisDesc")}
            </p>
          </div>
          <h3 className="text-lg font-semibold">
            {t("dashboard.prescriptions.medicine")}
          </h3>
          <div className="space-y-2">
            <div className="flex gap-2">
              <p className="text-gray-400">
                {t("dashboard.prescriptions.dosageLabel")}:
              </p>
              <p className="font-semibold">50 mg</p>
            </div>
            <div className="flex gap-2">
              <p className="text-gray-400">
                {t("dashboard.prescriptions.startDateLabel")}:
              </p>
              <p className="font-semibold">21.09.2025</p>
            </div>
            <div className="flex gap-2">
              <p className="text-gray-400">
                {t("dashboard.prescriptions.durationLabel")}:
              </p>
              <p className="font-semibold">
                2 {t("dashboard.prescriptions.durationValue")}
              </p>
            </div>
          </div>
        </div>
      </div>
    </PageWrapper>
  );
}
