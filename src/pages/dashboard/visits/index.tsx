import { useTranslation } from "react-i18next";
import PageWrapper from "@/components/common/page-wrapper";

export default function VisitsPage() {
  const { t } = useTranslation();

  return (
    <PageWrapper className="flex items-center justify-center h-96">
      <h1 className="text-2xl font-semibold text-gray-600">
        {t("dashboard.visits.title")}
      </h1>
    </PageWrapper>
  );
}
