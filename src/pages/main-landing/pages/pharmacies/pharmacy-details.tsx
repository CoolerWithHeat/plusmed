import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
} from "@/components";
import PageWrapper from "@/components/common/page-wrapper";
import Map from "@/pages/main-landing/pages/pharmacies/map";
import PharmacyInfo from "@/pages/main-landing/pages/pharmacies/pharmacy-info"
import { MoveRight } from "lucide-react";
import { useTranslation } from "react-i18next";


export default function PharmacyPage() {
  const { t } = useTranslation();
  return (
    <PageWrapper>
      <div className="container mx-auto space-y-5">
        <Breadcrumb>
        <BreadcrumbList>
          <BreadcrumbItem className="text-sm text-foreground">
            <BreadcrumbLink href="/">Bosh sahifa</BreadcrumbLink>
          </BreadcrumbItem>
          <MoveRight size={12} />
          <BreadcrumbItem className="text-sm text-foreground">
            <BreadcrumbLink href="/specialists">
              {t("navigationLinks.pharmacies")}
            </BreadcrumbLink>
          </BreadcrumbItem>
        </BreadcrumbList>
      </Breadcrumb>{" "}
      <div className="flex flex-row justify-between items-center">
        <h1 className="font-sans font-semibold text-xl">Gloriamed</h1>
        <p className="font-sans text-sm text-[#000D2480] ">
          {t("landing-parts.pharmacies-details.updated")} <span>12.03.2025</span>
        </p>
      </div>
      <div className="flex flex-col lg:flex-row justify-between items-center gap-4">
       <Map/>
      <PharmacyInfo/>
      
      </div>
      
      </div>
    </PageWrapper>
  );
}
