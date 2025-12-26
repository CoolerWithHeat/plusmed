import { useTranslation } from "react-i18next"
import DoctorCarousel from "./_components/doctor-carousel"
import { DoctorsAPI } from "@/services/docstors";
import type { Doctor } from "@/types/doctor";
import { PatientsService } from "@/services/_authenticated/patients";
import { AppointmentCard } from "../make-appointment/_components/appointment-card";
import { useNavigate } from "react-router-dom";

const { useFetchLeaders } = new DoctorsAPI();
const { useFetchMyPatients } = new PatientsService();

export const DoctorGeneral = () => {
    const { t } = useTranslation()
    const navigate = useNavigate()

    const { data: leaderDoctorsData, isLoading: isLoadingLeaders } =
        useFetchLeaders(10, 1, true);

    const leaderDoctors: Doctor[] = leaderDoctorsData?.object && Array.isArray(leaderDoctorsData.object)
        ? leaderDoctorsData.object
        : [];

    const { data: myPatients } = useFetchMyPatients({
        page: "1",
        offset: "10"
    })

    return (
        <>
            {
                (myPatients?.appointmentResponses?.length ?? 0) > 0 && (
                    <div className="space-y-4">
                        <h2 className="text-xl font-semibold font-montserrat">
                            {t("navigationLinks.appointment")}
                        </h2>
                        {myPatients?.appointmentResponses?.map((appointment) => (
                            <AppointmentCard
                                key={appointment.appointmentId}
                                appointment={appointment}
                            />
                        ))}
                    </div>
                )
            }

            <div className="space-y-4">
                <h2 className="text-xl font-semibold font-montserrat">
                    {t("dashboard.general.leader_doctors")}
                </h2>
                <DoctorCarousel doctors={leaderDoctors} isLoading={isLoadingLeaders} onClick={(id: number) => navigate(`/dashboard/doctors/${id}`)} />
            </div>
        </>
    )
}