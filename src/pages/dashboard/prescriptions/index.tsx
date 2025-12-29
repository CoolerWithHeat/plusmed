import { useTranslation } from "react-i18next";
import PageWrapper from "@/components/common/page-wrapper";
import { H4 } from "@/components/typography";
import AddMedicines from "./_components/add-medicines";
import PrescriptionsAdd from "./_components/prescriptions-add";
import { PrescriptionsApi } from "@/services/prescriptions";
import { DynamicBreadcrumbs } from "@/components/dynamic-breadcrumb";
import { FullScreenLoader } from "@/components/loader";

const { useGetPatientPrescriptions } = new PrescriptionsApi();

export default function PrescriptionsPage() {
  const { t } = useTranslation();

  const { data, isLoading } = useGetPatientPrescriptions({
    page: "1",
    size: "10",
  });

  const prescriptions = data?.data ?? [];


  if (isLoading
  ) {
    return <FullScreenLoader />;
  }

  return (
    <PageWrapper className="   space-y-4">
      <DynamicBreadcrumbs
        items={[
          {
            link: location.pathname,
            title: t("dashboard.prescriptions.title"),
          },
        ]}
      />

      <div className="bg-background p-4 rounded-lg h-screen">
        <div className="flex  justify-between">
          <H4>{t("dashboard.prescriptions.title")}</H4>
          <PrescriptionsAdd />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 xl:grid-cols-4 gap-4">
          {prescriptions.map((item) => (
            <div key={item.id} className="border rounded-lg p-3 space-y-3">
              <div className="flex justify-between items-center">
                <h3 className="text-lg font-semibold">{item.doctorName}</h3>
                <AddMedicines />
              </div>

              <div className="space-y-1 flex flex-col">
                <h2 className="text-primary text-base font-semibold">
                  {t("dashboard.prescriptions.diagnosisTitle")}
                </h2>
                <p className="text-sm text-gray-400">{item.plan}</p>
              </div>

              <div className="flex gap-2">
                <p className="text-gray-400">
                  {t("dashboard.prescriptions.startDateLabel")}:
                </p>
                <p className="font-semibold">
                  {new Date(item.createdDate).toLocaleDateString()}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </PageWrapper>
  );
}
