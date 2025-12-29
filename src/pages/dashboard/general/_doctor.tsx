import { useTranslation } from "react-i18next";
import { DoctorsAPI } from "@/services/docstors";
import type { Doctor } from "@/types/doctor";
import { useNavigate } from "react-router-dom";
import { TimeSlotSelection } from "@/pages/main-landing/pages/specialist-profile/_components/time-slot-selection";
import { useTimeSlotAvailability } from "@/pages/main-landing/pages/specialist-profile/_components/use-time-slot-availability";
import { useAuthStore } from "@/stores/auth-store";
import LeaderDoctorsSection from "./_components/leader-doctors-section";
import PatientsSection from "./_components/patients-sections";
import { PatientsService } from "@/services/_authenticated/patients";

const { useFetchLeaders } = new DoctorsAPI();
const { useFetchMyPatients } = new PatientsService()

export const DoctorGeneral = () => {
  const { auth: { user } } = useAuthStore()
  const { t } = useTranslation();
  const navigate = useNavigate();

  const { data: leaderDoctorsData, isLoading: isLoadingLeaders } =
    useFetchLeaders(10, 1, true);

  const leaderDoctors: Doctor[] =
    leaderDoctorsData?.object && Array.isArray(leaderDoctorsData.object)
      ? leaderDoctorsData.object
      : [];

  const {
    selectedDate,
    selectedTimeSlot,
    setSelectedTimeSlot,
    timeSlots,
    onSelectDate,
  } = useTimeSlotAvailability({ doctorId: `${user?.id}` });

  const { data } = useFetchMyPatients({ page: "1", offset: "10" })
  console.log(data?.appointmentResponses);

  return (
    <div className="space-y-8">
      <div className="space-y-4">
        <h2 className="text-xl font-semibold font-montserrat">
          {t("navigationLinks.appointment")}
        </h2>
        <TimeSlotSelection
          selectedDate={selectedDate}
          onSelectDate={onSelectDate}
          timeSlots={timeSlots}
          selectedTimeSlot={selectedTimeSlot}
          setSelectedTimeSlot={setSelectedTimeSlot}
        />
      </div>
      {
        data?.totalSize ? (
          <div className="space-y-4">
            <h2 className="text-xl font-semibold font-montserrat">
              {t("navigationLinks.my-patients")}
            </h2>
            <PatientsSection
              data={data.appointmentResponses}
              isLoading={isLoadingLeaders}
              onClick={(id: number) => navigate(`/dashboard/doctors/${id}`)}
            />
          </div>
        ) : null
      }

      <div className="space-y-4">
        <h2 className="text-xl font-semibold font-montserrat">
          {t("dashboard.general.leader_doctors")}
        </h2>
        <LeaderDoctorsSection
          doctors={leaderDoctors}
          isLoading={isLoadingLeaders}
          onClick={(id: number) => navigate(`/dashboard/doctors/${id}`)}
        />
      </div>
    </div>
  );
};
