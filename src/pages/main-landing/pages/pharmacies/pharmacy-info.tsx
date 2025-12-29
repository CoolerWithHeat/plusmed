import { useTranslation } from "react-i18next";
import type { PharmacyLocation } from "@/types/pharmacies";

interface PharmacyInfoProps {
  pharmacy: PharmacyLocation;
}

export default function PharmacInfo({ pharmacy }: PharmacyInfoProps) {
  const { t } = useTranslation();
  return (
    <div className="w-full h-300 md:h-full rounded-lg border border-[#aeadad80] p-5 space-y-3.5 ">
      <h2 className="text-sm font-bold font-sans flex gap-2">
        {t("landing-parts.pharmacies-details.address")}:
        <span className="font-montserrat font-normal">
          {pharmacy?.address || "N/A"}
        </span>
      </h2>

      {pharmacy?.landmark && (
        <>
          <div className="border-t w-full"></div>
          <h2 className="text-sm font-bold font-sans flex gap-2">
            {t("landing-parts.pharmacies-details.landmark")}:
            <span className="font-montserrat font-normal">
              {pharmacy.landmark}
            </span>
          </h2>
        </>
      )}

      {pharmacy?.mode && (
        <>
          <div className="border-t w-full"></div>
          <h2 className="text-sm font-bold font-sans flex gap-2">
            {t("landing-parts.pharmacies-details.work-hours")}:
            <span className="font-montserrat font-normal">{pharmacy.mode}</span>
          </h2>
        </>
      )}

      {pharmacy?.phone && (
        <>
          <div className="border-t w-full"></div>
          <h2 className="text-sm font-bold font-sans  flex gap-2">
            {t("landing-parts.pharmacies-details.phone-number")}:
            <span className="font-montserrat font-normal">
              {pharmacy.phone}
            </span>
          </h2>
        </>
      )}
    </div>
  );
}
