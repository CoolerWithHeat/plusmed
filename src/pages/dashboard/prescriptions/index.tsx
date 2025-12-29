import { Pill } from "lucide-react";
import { useTranslation } from "react-i18next";
import PageWrapper from "@/components/common/page-wrapper";
import { DynamicBreadcrumbs } from "@/components/dynamic-breadcrumb";
import { EmptyPlaceholder } from "@/components/empty-placeholder";
import { FullScreenLoader } from "@/components/loader";
import { H4 } from "@/components/typography";
import { initialPaginationParams } from "@/constants/pagination";
import { usePagination } from "@/hooks/pagination/use-pagination";
import { PrescriptionsApi } from "@/services/prescriptions";
import { useAuthStore } from "@/stores/auth-store";
import AddMedicines from "./_components/add-medicines";
import PrescriptionsAdd from "./_components/prescriptions-add";

const { useGetPatientPrescriptions, useGetDoctorPrescriptions } =
  new PrescriptionsApi();

export default function PrescriptionsPage() {
  const { t } = useTranslation();

  const { page, take } = usePagination();
  const {
    auth: { user },
  } = useAuthStore();

  const params = {
    page: page || initialPaginationParams.page,
    size: take || initialPaginationParams.pageSize,
  };

  const patientQuery = useGetPatientPrescriptions(params);
  const doctorQuery = useGetDoctorPrescriptions(params);

  const isPatient = user?.role === "patient";

  const { data, isLoading } = isPatient ? patientQuery : doctorQuery;

  const prescriptions = data?.data ?? [];

  if (isLoading) {
    return <FullScreenLoader />;
  }

  return (
    <PageWrapper className="space-y-4 py-1">
      <DynamicBreadcrumbs
        items={[
          {
            link: location.pathname,
            title: t("dashboard.prescriptions.title"),
          },
        ]}
      />

      <div className="bg-background p-4 rounded-lg space-y-4">
        <div className="flex justify-between">
          <H4>{t("dashboard.prescriptions.title")}</H4>
          <PrescriptionsAdd />
        </div>

        {prescriptions.length === 0 ? (
        
            <EmptyPlaceholder>
                         <EmptyPlaceholder.Icon icon={<Pill />} />
              <EmptyPlaceholder.Title>
                {t("dashboard.prescriptions.noPrescriptions")}
              </EmptyPlaceholder.Title>

              <EmptyPlaceholder.Description>
                {t("dashboard.prescriptions.noPrescriptionsDescription")}
              </EmptyPlaceholder.Description>

  
            </EmptyPlaceholder>
       
        ) : (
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
        )}
      </div>
    </PageWrapper>
  );
}
