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
import { ClinicsAPI } from "@/services/clinics";
import type { Clinic } from "@/types/clinic";
import { formatDateLocal } from "@/utils/date-format";
import ClinicDetailsGuidance from "../_components/clinic-details-guidance";

const MapClincDetailsMap = lazy(
  () => import("../_components/clinic-details-map")
);

const { useFetchClinicFindOne } = new ClinicsAPI();

export default function ClinicsDetails() {
  const { t } = useTranslation();
  const { id } = useParams<{ id: string }>() as { id: string };

  const { mutateAsync, isPending, error, data } = useFetchClinicFindOne({
    slug: id,
  });

  useEffect(() => {
    mutateAsync({ slug: id });
  }, [id]);

  if (isPending) {
    return <FullScreenLoader />;
  }

  if (error instanceof AxiosError) {
    throw new Error(error?.response?.data?.message || "An error occpupted!");
  }

  return (
    <PageWrapper>
      <div className="container mx-auto space-y-6 py-8">
        <Breadcrumb>
          <BreadcrumbList>
            <BreadcrumbItem className="text-sm text-foreground">
              <BreadcrumbLink href="/">
                {t("navigationLinks.home")}
              </BreadcrumbLink>
            </BreadcrumbItem>

            <MoveRight size={12} />

            <BreadcrumbItem className="text-sm text-foreground">
              <BreadcrumbLink href="/clinics">
                {t("landing-parts.clinics.title")}
              </BreadcrumbLink>
            </BreadcrumbItem>

            <MoveRight size={12} />

            <BreadcrumbItem className="text-sm font-medium text-foreground">
              {data?.data?.name}
            </BreadcrumbItem>
          </BreadcrumbList>
        </Breadcrumb>

        <div className="flex flex-row justify-between items-center ">
          <h1 className="font-sans font-semibold text-xl">
            {data?.data?.name}
          </h1>
          <p className="font-sans text-sm text-[#000D2480] ">
            {t("landing-parts.clinics-details.updated")}{" "}
            <span>
              {formatDateLocal(data?.data?.lastUpdatedDate as string)}
            </span>
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          <Suspense fallback={<p>Loading....</p>}>
            <MapClincDetailsMap clinicInfo={data?.data as Clinic} />
          </Suspense>
          <ClinicDetailsGuidance clinic={data?.data as Clinic} />
        </div>
      </div>
    </PageWrapper>
  );
}
