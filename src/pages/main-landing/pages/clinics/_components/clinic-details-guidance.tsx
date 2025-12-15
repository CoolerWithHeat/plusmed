import { useTranslation } from "react-i18next";
import { useParams } from "react-router-dom";
import { useClinicsStore } from "../_store/clinics-store";

interface ClinicDetailsGuidanceProps {
  isLoading?: boolean;
}

export default function ClinicDetailsGuidance({ isLoading = false}: ClinicDetailsGuidanceProps) {
  const { clinics } = useClinicsStore();
  const { t } = useTranslation();
  const { id } = useParams<{ id: string }>();

  if (!clinics.length) {
    return (
      <p className="text-sm text-muted-foreground">
        Клиники не найдены
      </p>
    );
  }

  const clinic = clinics.find(
    (clinic) => clinic.id === Number(id)
  );

  if (!clinic) {
    return (
      <p className="text-sm text-muted-foreground">
        Клиника не найдена
      </p>
    );
  }

  return (
    <div className="w-full lg:w-[690px] h-300 md:h-full rounded-lg border border-[#aeadad80] p-5 space-y-3.5">
      <h2 className="text-sm font-bold font-sans">
        Nomi:{" "}
        <span className="font-montserrat font-normal">
          {clinic.name}
        </span>
      </h2>

      <div className="border-t w-full" />

      <h2 className="text-sm font-bold font-sans">
        Adress:{" "}
        <span className="font-montserrat font-normal">
          {clinic.address}
        </span>
      </h2>

      <div className="border-t w-full" />

      <h2 className="text-sm font-bold font-sans">
        {t("landing-parts.pharmacies-details.landmark")}{" "}
        <span className="font-montserrat font-normal">
          {clinic.landmark}
        </span>
      </h2>

      <div className="border-t w-full" />

      <h2 className="text-sm font-bold font-sans">
        {t("landing-parts.pharmacies-details.work-hours")}{" "}
        <span className="font-montserrat font-normal">
          {clinic.mode || "-"}
        </span>
      </h2>

      <div className="border-t w-full" />

      <h2 className="text-sm font-bold font-sans">
        {t("landing-parts.pharmacies-details.phone-number")}{" "}
        <span className="font-montserrat font-normal">
          {clinic.phone}
        </span>
      </h2>
    </div>
  );
}
