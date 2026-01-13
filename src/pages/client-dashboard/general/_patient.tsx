import { CalendarX } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { useTranslation } from "react-i18next";
import { useNavigate } from "react-router-dom";
import { toast } from "sonner";
import { ConfirmDialog } from "@/components/confirm-dialog";
import { Button } from "@/components/ui/button";
import { Calendar } from "@/components/ui/calendar";
import { RatePagination } from "@/components/ui/rate-pagination";
import { Skeleton } from "@/components/ui/skeleton";
import { usePagination } from "@/hooks/pagination/use-pagination";
import { AppointmentApi } from "@/services/appointment";
import { DoctorsAPI } from "@/services/doctors";
import type { Doctor } from "@/types/doctor";
import { formatToYYYYMMDD } from "@/utils/date-format";
import RescheduleAppointmentModal from "../appointments/_components/reschedule-appointment";
import DoctorCarousel from "./_components/leader-doctors-section";
import { PatientAppointmentCard } from "./_components/patient-appointment-card";

const { useFetchFavouriteDoctors, useFetchLeaders, useGetMyDoctors } =
  new DoctorsAPI();
const { useGetPatientAppointment, useCancelAppointment } = new AppointmentApi();

export const PatientGeneral = () => {
  const { t, i18n } = useTranslation();
  const navigate = useNavigate();
  const { page } = usePagination();
  const [selectedDate, setSelectedDate] = useState<Date>(new Date());

  const formatDate = (date: Date) => {
    const language = i18n.language;

    if (language === "uz-UZ") {
      const months = [
        "Yanvar",
        "Fevral",
        "Mart",
        "Aprel",
        "May",
        "Iyun",
        "Iyul",
        "Avgust",
        "Sentabr",
        "Oktabr",
        "Noyabr",
        "Dekabr",
      ];
      const day = date.getDate();
      const month = months[date.getMonth()];
      const year = date.getFullYear();
      return `${day}-${month}, ${year}`;
    }

    return date.toLocaleDateString(language, {
      year: "numeric",
      month: "long",
      day: "numeric",
    });
  };
  const [appointmentToReschedule, setAppointmentToReschedule] = useState<
    any | null
  >(null);
  const [isRescheduleModalOpen, setIsRescheduleModalOpen] = useState(false);
  const [appointmentToCancel, setAppointmentToCancel] = useState<any | null>(
    null
  );
  const [isCancelDialogOpen, setIsCancelDialogOpen] = useState(false);
  const [isCancelling, setIsCancelling] = useState(false);

  const pageSize = 4;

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

  const { mutateAsync: cancelAppointment } = useCancelAppointment();

  useEffect(() => {
    const formattedDate = formatToYYYYMMDD(selectedDate);
    mutateAsync({
      page: String(page),
      size: String(pageSize),
      status: formattedDate,
    });
  }, [selectedDate, page, pageSize, mutateAsync]);

  const appointments = useMemo(() => {
    if (!data?.appointmentResponses) return [];
    return data.appointmentResponses;
  }, [data]);

  const totalCount = data?.totalSize || 0;
  const totalPages = data?.totalPages || 1;

  // Only show loading skeleton on initial load, not on page changes
  const showLoadingSkeleton = !data && isLoadingData;

  const handleCancelAppointment = (appointment: any) => {
    setAppointmentToCancel(appointment);
    setIsCancelDialogOpen(true);
  };

  const confirmCancelAppointment = async () => {
    if (!appointmentToCancel) return;

    console.log("🚀 Bekor qilish boshlandi (Dashboard):", appointmentToCancel);
    try {
      setIsCancelling(true);
      const result = await cancelAppointment(appointmentToCancel.appointmentId);
      console.log(
        "✅ Muvaffaqiyatli bekor qilindi (Dashboard), natija:",
        result
      );
      toast.success(
        t(
          "dashboard.appointments.delete_success",
          "Appointment cancelled successfully"
        )
      );

      // Close dialog and refresh appointments
      setIsCancelDialogOpen(false);
      setAppointmentToCancel(null);
      mutateAsync({
        page: String(page),
        size: String(pageSize),
        status: formatToYYYYMMDD(selectedDate),
      });
    } catch (error) {
      console.error(
        "❌ Appointment bekor qilishda xatolik (Dashboard):",
        error
      );
      toast.error(
        t("dashboard.appointments.delete_error", "Failed to cancel appointment")
      );
    } finally {
      setIsCancelling(false);
    }
  };

  return (
    <>
      <RescheduleAppointmentModal
        appointment={appointmentToReschedule}
        open={isRescheduleModalOpen}
        onClose={() => {
          setIsRescheduleModalOpen(false);
          setAppointmentToReschedule(null);
        }}
        onSuccess={() => {
          mutateAsync({
            page: String(page),
            size: String(pageSize),
            status: formatToYYYYMMDD(selectedDate),
          });
        }}
      />

      <div className="space-y-4">
        <h2 className="text-xl font-semibold font-montserrat">
          {t("navigationLinks.appointment")}
        </h2>
        <div className="flex flex-col-reverse lg:flex-row gap-6 bg-background rounded-2xl p-4 items-start justify-start">
          {/* Calendar on the left */}
          <div className="flex h-[300px] lg:w-max w-full justify-center lg:justify-start flex-shrink-0">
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
                  {formatDate(selectedDate)}
                </p>
              </div>
              <Button
                onClick={() => navigate("/dashboard/appointments")}
                variant="outline"
                className="!bg-primary text-white font-semibold text-sm hover:text-white"
              >
                {t("dashboard.general.view_all", "View All")}
              </Button>
            </div>

            {showLoadingSkeleton ? (
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {[...Array(pageSize)].map((_, idx) => (
                  <div key={idx} className="space-y-3">
                    <Skeleton className="h-56 w-full rounded-xl" />
                  </div>
                ))}
              </div>
            ) : appointments.length > 0 ? (
              <>
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-4">
                  {appointments.map((appointment: any) => (
                    <PatientAppointmentCard
                      key={appointment.appointmentId}
                      appointment={appointment}
                      onReschedule={() => {
                        setAppointmentToReschedule(appointment);
                        setIsRescheduleModalOpen(true);
                      }}
                      onCancel={() => handleCancelAppointment(appointment)}
                      onChat={() =>
                        navigate(
                          `/dashboard/messages?doctorId=${appointment.doctorId}`
                        )
                      }
                    />
                  ))}
                </div>
                {totalPages > 1 && <RatePagination total={totalCount} />}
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

      <ConfirmDialog
        open={isCancelDialogOpen}
        onOpenChange={setIsCancelDialogOpen}
        title={t(
          "dashboard.appointments.cancel_appointment_title",
          "Cancel Appointment"
        )}
        desc={t(
          "dashboard.appointments.cancel_appointment_description",
          "Are you sure you want to cancel this appointment? This action cannot be undone."
        )}
        cancelBtnText={t("common.cancel", "Cancel")}
        confirmText={t(
          "dashboard.appointments.confirm_cancel",
          "Yes, Cancel Appointment"
        )}
        destructive={true}
        isLoading={isCancelling}
        handleConfirm={confirmCancelAppointment}
      />
    </>
  );
};
