import { useTranslation } from "react-i18next";
import DoctorCarousel from "./_components/doctor-carousel";
import { DoctorsAPI } from "@/services/docstors";
import type { Doctor } from "@/types/doctor";

const { useFetchLeaders } = new DoctorsAPI();
// const { useFetchMyPatients } = new PatientsService();

export const DoctorGeneral = () => {
  const { t } = useTranslation()

  const { data: leaderDoctorsData, isLoading: isLoadingLeaders } =
    useFetchLeaders(10, 1, true);

  const leaderDoctors: Doctor[] =
    leaderDoctorsData?.object && Array.isArray(leaderDoctorsData.object)
      ? leaderDoctorsData.object
      : [];

  return (
    <>
      <div className="space-y-4 ">
        <h2 className="text-xl font-semibold font-montserrat">
          {t("navigationLinks.appointment")}
        </h2>
      </div>
      <div className="space-y-4 ">
        <h2 className="text-xl font-semibold font-montserrat">
          {t("dashboard.general.leader_doctors")}
        </h2>
        <DoctorCarousel doctors={leaderDoctors} isLoading={isLoadingLeaders} />
      </div>
    </>
  );
};
