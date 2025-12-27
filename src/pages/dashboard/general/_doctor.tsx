import { useTranslation } from "react-i18next";
import DoctorCarousel from "./_components/doctor-carousel";
import { DoctorsAPI } from "@/services/docstors";
import type { Doctor } from "@/types/doctor";
<<<<<<< HEAD
import { PatientsService } from "@/services/_authenticated/patients";
import { AppointmentCard } from "../make-appointment/_components/appointment-card";
import { useNavigate } from "react-router-dom";
=======
// import { PatientsService } from "@/services/_authenticated/patients";
// import { AppointmentCard } from "../make-appointment/_components/appointment-card";
>>>>>>> d2afaf7a78f32cae977c7209e7726cb191aed383

const { useFetchLeaders } = new DoctorsAPI();
// const { useFetchMyPatients } = new PatientsService();

export const DoctorGeneral = () => {
<<<<<<< HEAD
    const { t } = useTranslation()
    const navigate = useNavigate()
=======
  const { t } = useTranslation();
>>>>>>> d2afaf7a78f32cae977c7209e7726cb191aed383

  const { data: leaderDoctorsData, isLoading: isLoadingLeaders } =
    useFetchLeaders(10, 1, true);

  const leaderDoctors: Doctor[] =
    leaderDoctorsData?.object && Array.isArray(leaderDoctorsData.object)
      ? leaderDoctorsData.object
      : [];

  //   const { data: myPatients } = useFetchMyPatients({
  //     page: "1",
  //     offset: "10",
  //   });

  return (
    <>
      <div className="space-y-4 ">
        <h2 className="text-xl font-semibold font-montserrat">
          {t("navigationLinks.appointment")}
        </h2>
        {/* {myPatients?.appointmentResponses?.map((appointment) => (
                             <AppointmentCard
                                key={appointment.appointmentId}
                                appointment={appointment}
                            />
<<<<<<< HEAD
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
=======
                        ))} */}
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
>>>>>>> d2afaf7a78f32cae977c7209e7726cb191aed383
