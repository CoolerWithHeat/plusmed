import { AxiosError } from "axios";
import { MoveRight } from "lucide-react";
import { lazy, Suspense, useEffect } from "react";
import { useTranslation } from "react-i18next";
import { useParams } from "react-router-dom";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
} from "@/components";
import PageWrapper from "@/components/common/page-wrapper";
import { FullScreenLoader } from "@/components/loader";
import { PharmaciesAPI } from "@/services/pharmacies";
import type { PharmacyLocation } from "@/types/pharmacies";
import { formatDateLocal } from "@/utils/date-format";

const Map = lazy(() => import("@/pages/main-landing/pages/pharmacies/map"));
const PharmacyInfo = lazy(
  () => import("@/pages/main-landing/pages/pharmacies/pharmacy-info")
);

const { useFetchPharmacyFindOne } = new PharmaciesAPI();

export default function PharmacyPage() {
  const { t } = useTranslation();
  const { id } = useParams<{ id: string }>() as { id: string };

  const { mutateAsync, isPending, error, data } = useFetchPharmacyFindOne({
    slug: id,
  });

  useEffect(() => {
    mutateAsync({ slug: id });
  }, [id, mutateAsync]);

  if (isPending) {
    return <FullScreenLoader />;
  }

  if (error instanceof AxiosError) {
    throw new Error(error?.response?.data?.message || "An error occurred!");
  }

  return (
    <PageWrapper>
      <div className="container mx-auto space-y-5">
        <Breadcrumb>
          <BreadcrumbList>
            <BreadcrumbItem className="text-sm text-foreground">
              <BreadcrumbLink href="/">
                {t("navigationLinks.home")}
              </BreadcrumbLink>
            </BreadcrumbItem>

            <MoveRight size={12} />

            <BreadcrumbItem className="text-sm text-foreground">
              <BreadcrumbLink href="/pharmacies">
                {t("landing-parts.pharmacies.title")}
              </BreadcrumbLink>
            </BreadcrumbItem>

            <MoveRight size={12} />

            <BreadcrumbItem className="text-sm font-medium text-foreground">
              {data?.data?.name}
            </BreadcrumbItem>
          </BreadcrumbList>
        </Breadcrumb>

        <div className="flex flex-row justify-between items-center">
          <h1 className="font-sans font-semibold text-xl">
            {data?.data?.name}
          </h1>
          <p className="font-sans text-sm text-[#000D2480]">
            {t("landing-parts.pharmacies-details.updated")}{" "}
            <span>
              {data?.data?.lastUpdatedDate
                ? formatDateLocal(data.data.lastUpdatedDate)
                : "N/A"}
            </span>
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          <Suspense fallback={<p>Loading....</p>}>
            <Map pharmacyInfo={data?.data as PharmacyLocation} />
          </Suspense>
          <PharmacyInfo pharmacy={data?.data as PharmacyLocation} />
        </div>
      </div>
    </PageWrapper>
  );
}
