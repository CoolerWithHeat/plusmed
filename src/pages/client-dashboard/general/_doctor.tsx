import { Button } from "@/components/ui/button";
import { TimeSlotSelection } from "@/pages/main-landing/pages/specialist-profile/_components/time-slot-selection";
import { useTimeSlotAvailability } from "@/pages/main-landing/pages/specialist-profile/_components/use-time-slot-availability";
import { DoctorsAPI } from "@/services/doctors";
import { useAuthStore } from "@/stores/auth-store";
import type { Doctor } from "@/types/doctor";
import { CalendarClock } from "lucide-react";
import { useTranslation } from "react-i18next";
import { useNavigate } from "react-router-dom";
import LeaderDoctorsSection from "./_components/leader-doctors-section";

const { useFetchLeaders } = new DoctorsAPI();

export const DoctorGeneral = () => {
  const {
    auth: { user },
  } = useAuthStore();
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

  return (
    <div className="space-y-8">
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-semibold font-montserrat">
            {t("navigationLinks.appointment")}
          </h2>
          <Button
            onClick={() => navigate("/dashboard/general/time-slot-management")}
            className="!bg-primary hover:!bg-primary gap-2"
          >
            <CalendarClock className="w-4 h-4" />
            {t("time-slot-management.title")}
          </Button>
        </div>
        <TimeSlotSelection
          selectedDate={selectedDate}
          onSelectDate={onSelectDate}
          timeSlots={timeSlots}
          selectedTimeSlot={selectedTimeSlot}
          setSelectedTimeSlot={setSelectedTimeSlot}
        />
      </div>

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
