import type { Clinic } from "@/types/clinic";
import { MinusIcon } from "lucide-react";
import { useTranslation } from "react-i18next";


interface ClinicGuidanceProps {
  clinic: Clinic
}

export default function ClinicDetailsGuidance({clinic}: ClinicGuidanceProps) {
  const { t } = useTranslation();

    return (
    <div className="w-full h-300 md:h-full rounded-lg border border-[#aeadad80] p-5 space-y-3.5">
      <h2 className="text-sm font-bold font-sans">
        {t("landing-parts.clinics-details.name")}{" "}
        <span className="font-montserrat font-normal">
          {clinic?.name}
        </span>
      </h2>

      <div className="border-t w-full" />

      <h2 className="text-sm font-bold font-sans">
        {t("landing-parts.clinics-details.address")}{" "}
        <span className="font-montserrat font-normal">
          {clinic?.address}
        </span>
      </h2>

      <div className="border-t w-full" />

      <h2 className="text-sm font-bold font-sans flex flex-row">
        {t("landing-parts.clinics-details.landmark")}{" "}
        <span className="font-montserrat font-normal">
          {clinic?.landmark || <MinusIcon/>}
        </span>
      </h2>

      <div className="border-t w-full" />

      <h2 className="text-sm font-bold font-sans">
        {t("landing-parts.clinics-details.work-hours")}{" "}
        <span className="font-montserrat font-normal">
          {clinic?.mode || "-"}
        </span>
      </h2>

      <div className="border-t w-full" />

      <h2 className="text-sm font-bold font-sans">
        {t("landing-parts.clinics-details.phone-number")}{" "}
        <span className="font-montserrat font-normal">
          {clinic?.phone}
        </span>
      </h2>
    </div>
  );
}
