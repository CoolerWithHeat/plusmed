import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
} from "@/components";
import PageWrapper from "@/components/common/page-wrapper";
import MapClincDetailsMap from "@/pages/main-landing/pages/clinics/_components/clinic-details-map";
import { ClinicsAPI } from "@/services/clinics";
import { MoveRight } from "lucide-react";
import { useTranslation } from "react-i18next";
import { useParams } from "react-router-dom";
import ClinicDetailsGuidance from "../_components/clinic-details-guidance";
import { useEffect } from "react";

const {useFetchClinicFindOne} = new ClinicsAPI()

export default function ClinicsDetails() {
  const { t } = useTranslation();
  const { id } = useParams<{id: string}>() as {id: string;};


  const {mutateAsync, isPending, error, data} = useFetchClinicFindOne({slug: id})


  useEffect(() => {
    mutateAsync({slug: id})
  }, [id]);

  console.log(data)

  return (
    <PageWrapper>
      <div className="container mx-auto py-8 space-y-5">
        <Breadcrumb>
          <BreadcrumbList>
          
            <BreadcrumbItem className="text-sm text-foreground">
              <BreadcrumbLink href="/">{t("navigationLinks.home")}</BreadcrumbLink>
            </BreadcrumbItem>

            <MoveRight size={12} />

            <BreadcrumbItem className="text-sm text-foreground">
              <BreadcrumbLink href="/clinics">All clinics</BreadcrumbLink>
            </BreadcrumbItem>

            <MoveRight size={12} />

            <BreadcrumbItem className="text-sm font-medium text-foreground">
              {/* {clinic?.name || "Loading..."} */}
            </BreadcrumbItem>

          </BreadcrumbList>
        </Breadcrumb>

        <div className="flex flex-row justify-between items-center">
          <h1 className="font-sans font-semibold text-xl">
            {/* {clinic?.name || "Loading..."} */}
          </h1>
          <p className="font-sans text-sm text-[#000D2480]">
            {t("landing-parts.pharmacies-details.updated")}{" "}
            <span>12.03.2025</span>
          </p>
        </div>

        <div className="flex flex-col lg:flex-row justify-between items-center gap-4">
          <MapClincDetailsMap />
          <ClinicDetailsGuidance />
        </div>
      </div>
    </PageWrapper>
  );
}
