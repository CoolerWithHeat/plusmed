import { CalendarX } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { useTranslation } from "react-i18next";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Calendar } from "@/components/ui/calendar";
import { RatePagination } from "@/components/ui/rate-pagination";
import { Skeleton } from "@/components/ui/skeleton";
import { usePagination } from "@/hooks/pagination/use-pagination";
import { AppointmentApi } from "@/services/appointment";
import { DoctorsAPI } from "@/services/doctors";
import type { Doctor } from "@/types/doctor";
import type { IPatient } from "@/types/_authenticated/patient";
import { formatToYYYYMMDD } from "@/utils/date-format";
import DoctorCarousel from "./_components/leader-doctors-section";
import { PatientAppointmentCard } from "./_components/patient-appointment-card";
import { AuthCheck } from "@/services/auth/check";
import { useAuthStore } from "@/stores/auth-store";

const { useFetchFavouriteDoctors, useFetchLeaders, useGetMyDoctors } =
  new DoctorsAPI();
const { useGetPatientAppointment } = new AppointmentApi();
const { useRegistrationPatient } = new AuthCheck();

export const PatientGeneral = () => {
  // from in don't touch ---------------------------------------
  const {
    auth: { user, setUser },
  } = useAuthStore();
  const { t } = useTranslation();
  const navigate = useNavigate();
  const { page } = usePagination();

  const { mutateAsync: registerPatient, data: patientInfo } =
    useRegistrationPatient();

  useEffect(() => {
    if (patientInfo) {
      setUser({
        ...user,
        id: patientInfo?.id,
      });
    }
  }, [patientInfo]);

  useEffect(() => {
    if (!user) return;
    registerPatient({
      fullName: user?.fullName as string,
      mobileNumber: user?.mobileNumber as string,
    });
  }, []);

  // to here ---------------------------------------------

  const [selectedDate, setSelectedDate] = useState<Date>(new Date());
  const [appointments, setAppointments] = useState<IPatient[]>([]);
  const [totalAppointments, setTotalAppointments] = useState<number>(0);
  const [isLoadingAppointments, setIsLoadingAppointments] = useState(false);

  // Page size for two-row layout (4 columns x 2 rows = 8 items per page)
  const pageSize = 8;

  const {
    data: favoriteDoctors,
    isLoading: isLoadingFavorites,
    isFetched: isFavoritesFetched,
  } = useFetchFavouriteDoctors();

  const { data: leaderDoctorsData, isLoading: isLoadingLeaders } =
    useFetchLeaders(10, 1, true);

  const hasFavoriteDoctors =
    isFavoritesFetched &&
    Array.isArray(favoriteDoctors) &&
    favoriteDoctors.length > 0;

  const leaderDoctors: Doctor[] =
    leaderDoctorsData?.object && Array.isArray(leaderDoctorsData.object)
      ? leaderDoctorsData.object
      : [];

  const displayDoctors: Doctor[] = hasFavoriteDoctors
    ? favoriteDoctors
    : leaderDoctors;
  const isDoctorsLoading = isLoadingFavorites || isLoadingLeaders;

  const { data: myDoctors } = useGetMyDoctors();

  const {
    data,
    mutateAsync,
    isPending: isLoadingData,
  } = useGetPatientAppointment();

  useEffect(() => {
    const formattedDate = formatToYYYYMMDD(selectedDate);
    mutateAsync({
      page: String(page),
      size: String(pageSize),
      status: formattedDate,
    });
  }, [selectedDate, page, pageSize, mutateAsync]);

  const appointmentsForSelectedDate = useMemo(() => {
    if (!data?.appointmentResponses) return [];
    return data.appointmentResponses;
  }, [data]);

  const paginatedAppointments = useMemo(() => {
    const currentPage = Number(page) || 1;
    const startIndex = (currentPage - 1) * pageSize;
    const endIndex = startIndex + pageSize;
    return appointmentsForSelectedDate.slice(startIndex, endIndex);
  }, [appointmentsForSelectedDate, page, pageSize]);

  const totalCount = data?.totalSize || 0;

  useEffect(() => {
    setIsLoadingAppointments(isLoadingData);
    setAppointments(paginatedAppointments);
    setTotalAppointments(totalCount);
  }, [isLoadingData, paginatedAppointments, totalCount]);

  return (
    <>
      <div className="space-y-4">
        <h2 className="text-xl font-semibold font-montserrat">
          {t("navigationLinks.appointment")}
        </h2>
        <div className="flex flex-col lg:flex-row gap-6 bg-background rounded-2xl p-4">
          {/* Calendar on the left */}
          <div className="flex justify-center lg:justify-start flex-shrink-0">
            <Calendar
              mode="single"
              selected={selectedDate}
              disabled={{ before: new Date() }}
              onSelect={(date) => {
                if (date) {
                  setSelectedDate(date);
                }
              }}
              className="rounded-xl border border-gray-200 dark:border-gray-600 shadow-sm p-3 inline-block"
            />
          </div>

          {/* Appointments on the right */}
          <div className="flex-1 w-full">
            <div className="mb-4 flex items-center justify-between">
              <div>
                <h3 className="text-lg font-semibold font-montserrat">
                  {t("dashboard.general.appointments")}
                </h3>
                <p className="text-sm text-muted-foreground mt-1">
                  {selectedDate.toLocaleDateString(undefined, {
                    year: "numeric",
                    month: "long",
                    day: "numeric",
                  })}
                </p>
              </div>
              <Button
                onClick={() => navigate("/dashboard/appointments")}
                variant="outline"
                className="!bg-transparent text-primary font-semibold text-sm hover:text-red-600"
              >
                {t("dashboard.general.view_all", "View All")}
              </Button>
            </div>

            {isLoadingAppointments ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
                {[...Array(pageSize)].map((_, idx) => (
                  <div key={idx} className="space-y-3">
                    <Skeleton className="h-56 w-full rounded-xl" />
                  </div>
                ))}
              </div>
            ) : appointments.length > 0 ? (
              <>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 mb-4">
                  {appointments.map((appointment) => (
                    <PatientAppointmentCard
                      key={appointment.appointmentId}
                      appointment={appointment}
                      onClick={() =>
                        navigate(
                          `/dashboard/make-appointment/${appointment.appointmentId}`
                        )
                      }
                    />
                  ))}
                </div>
                {totalAppointments > pageSize && (
                  <RatePagination total={totalAppointments} />
                )}
              </>
            ) : (
              <div className="flex flex-col items-center justify-center py-12 text-center">
                <CalendarX className="w-12 h-12 text-muted-foreground mb-3" />
                <h4 className="text-lg font-semibold mb-2">
                  {t("dashboard.general.no_appointments")}
                </h4>
                <p className="text-sm text-muted-foreground">
                  {t("dashboard.general.no_appointments_for_date")}
                </p>
              </div>
            )}
          </div>
        </div>
      </div>

      {myDoctors?.data?.length > 0 && (
        <div className="space-y-4">
          <h2 className="text-xl font-semibold font-montserrat">
            {t("dashboard.general.doctors")}
          </h2>
          <DoctorCarousel
            doctors={myDoctors?.data}
            isLoading={isDoctorsLoading}
            onClick={(id: number) => navigate(`/dashboard/doctors/${id}`)}
          />
        </div>
      )}

      <div className="space-y-4">
        <h2 className="text-xl font-semibold font-montserrat">
          {t("dashboard.general.leader_doctors")}
        </h2>
        <DoctorCarousel
          doctors={displayDoctors}
          isLoading={isDoctorsLoading}
          onClick={(id: number) => navigate(`/dashboard/doctors/${id}`)}
        />
      </div>
    </>
  );
};
