import { useTranslation } from "react-i18next";
import DoctorCarousel from "./_components/doctor-carousel";
import { DoctorsAPI } from "@/services/docstors";
import type { Doctor } from "@/types/doctor";
import { useNavigate } from "react-router-dom";

const { useFetchLeaders } = new DoctorsAPI();

export const DoctorGeneral = () => {
  const { t } = useTranslation();
  const navigate = useNavigate();

  const { data: leaderDoctorsData, isLoading: isLoadingLeaders } =
    useFetchLeaders(10, 1, true);

  const leaderDoctors: Doctor[] =
    leaderDoctorsData?.object && Array.isArray(leaderDoctorsData.object)
      ? leaderDoctorsData.object
      : [];

  return (
    <div>
      <div className="space-y-4">
        <h2 className="text-xl font-semibold font-montserrat">
          {t("dashboard.general.leader_doctors")}
        </h2>
        <DoctorCarousel
          doctors={leaderDoctors}
          isLoading={isLoadingLeaders}
          onClick={(id: number) => navigate(`/dashboard/doctors/${id}`)}
        />
      </div>
    </div>
  );
};
