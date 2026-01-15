import { AxiosError } from "axios";
import { CalendarX } from "lucide-react";
import { useEffect, useMemo, useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import { useNavigate } from "react-router-dom";
import { toast } from "sonner";
import PageWrapper from "@/components/common/page-wrapper";
import { ConfirmDialog } from "@/components/confirm-dialog";
import { DynamicBreadcrumbs } from "@/components/dynamic-breadcrumb";
import { EmptyPlaceholder } from "@/components/empty-placeholder";
import { H2 } from "@/components/typography";
import { Skeleton } from "@/components/ui/skeleton";
import { useQueryParamUtils } from "@/hooks/use-query-param-utils";
import { cn } from "@/lib/utils";
import { AppointmentDetailsModal } from "@/pages/client-dashboard/general/_components/appointment-details-modal";
import { PatientAppointmentCard } from "@/pages/client-dashboard/general/_components/patient-appointment-card";
import { AppointmentApi } from "@/services/appointment";
import type { IPatient } from "@/types/_authenticated/patient";
import { formatToYYYYMMDD } from "@/utils/date-format";
import { AppointmentFilterPanel } from "./_components/filter-panel";
import RescheduleAppointmentModal from "./_components/reschedule-appointment";

const { useGetFilteredAppointmentsInfinite } = new AppointmentApi();

export default function AppointmentsPage() {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const location = window.location;
  const loadMoreRef = useRef<HTMLDivElement | null>(null);
  const [selectedAppointment, setSelectedAppointment] =
    useState<IPatient | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [appointmentToUpdate, setAppointmentToUpdate] =
    useState<IPatient | null>(null);
  const [isUpdateModalOpen, setIsUpdateModalOpen] = useState(false);
  const [appointmentToCancel, setAppointmentToCancel] =
    useState<IPatient | null>(null);
  const [isCancelDialogOpen, setIsCancelDialogOpen] = useState(false);
  const [isCancelling, setIsCancelling] = useState(false);

  const { mutateAsync: cancelAppointment } =
    new AppointmentApi().useCancelAppointment();

  const { queryParams } = useQueryParamUtils();

  const filters = useMemo(
    () => ({
      pageSize: 4,
      status: queryParams.status || "all",
      date: queryParams.date
        ? formatToYYYYMMDD(new Date(queryParams.date))
        : undefined,
    }),
    [queryParams]
  );

  const {
    data,
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage,
    isLoading,
    error,
    refetch,
  } = useGetFilteredAppointmentsInfinite(filters);

  useEffect(() => {
    if (!loadMoreRef.current) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const first = entries[0];
        if (first.isIntersecting && hasNextPage && !isFetchingNextPage) {
          fetchNextPage();
        }
      },
      {
        root: null,
        rootMargin: "250px",
        threshold: 0,
      }
    );

    observer.observe(loadMoreRef.current);

    return () => {
      observer.disconnect();
    };
  }, [fetchNextPage, hasNextPage, isFetchingNextPage]);

  const appointments: IPatient[] =
    data?.pages.flatMap((page) => page.appointmentResponses) ?? [];

  if ((error as unknown as AxiosError) instanceof AxiosError) {
    throw new Error("An error occurred while fetching appointments!");
  }

  const handleCancelAppointment = (appointment: IPatient) => {
    setAppointmentToCancel(appointment);
    setIsCancelDialogOpen(true);
  };

  const confirmCancelAppointment = async () => {
    if (!appointmentToCancel) return;

    try {
      setIsCancelling(true);
      await cancelAppointment(appointmentToCancel.appointmentId);
      toast.success(
        t(
          "dashboard.appointments.delete_success",
          "Appointment cancelled successfully"
        )
      );

      setIsCancelDialogOpen(false);
      setAppointmentToCancel(null);
      refetch();
    } catch (error) {
      toast.error(
        t("dashboard.appointments.delete_error", "Failed to cancel appointment")
      );
    } finally {
      setIsCancelling(false);
    }
  };

  const rescheduleAppointment = (appointment: IPatient) => {
    setAppointmentToUpdate(appointment);
    setIsUpdateModalOpen(true);
  };

  const handleUpdateSuccess = () => {
    refetch();
  };

  return (
    <PageWrapper className="relative space-y-4">
      <DynamicBreadcrumbs
        items={[
          {
            link: location.pathname,
            title: t("navigationLinks.appointments", "Appointments"),
          },
        ]}
      />
      <div className="space-y-4 bg-background rounded-lg p-4 mb-20">
        <div className="flex justify-between">
          <H2 className="border-none font-montserrat lg:text-xl md:text-lg text-base py-0">
            {t("navigationLinks.appointments", "Appointments")}
          </H2>
          <AppointmentFilterPanel />
        </div>
        <div
          id="page__main__"
          className={cn(
            "sticky top-0 left-0 w-full",
            "grid grid-cols-1 md:grid-cols-2 gap-6 mt-4"
          )}
        >
          {!isLoading && appointments.length === 0 ? (
            <div className="col-span-1 md:col-span-2">
              <EmptyPlaceholder>
                <EmptyPlaceholder.Icon
                  icon={<CalendarX className="size-8" />}
                />
                <EmptyPlaceholder.Title>
                  {t(
                    "dashboard.general.no_appointments",
                    "No appointments found"
                  )}
                </EmptyPlaceholder.Title>
                <EmptyPlaceholder.Description>
                  {t(
                    "dashboard.general.no_appointments_description",
                    "Try adjusting your filters or search query"
                  )}
                </EmptyPlaceholder.Description>
              </EmptyPlaceholder>
            </div>
          ) : (
            appointments?.map((appointment) => (
              <div key={appointment.appointmentId}>
                <PatientAppointmentCard
                  appointment={appointment}
                  onClick={() => {
                    setSelectedAppointment(appointment);
                    setIsModalOpen(true);
                  }}
                  onReschedule={() => rescheduleAppointment(appointment)}
                  onCancel={() => handleCancelAppointment(appointment)}
                  onChat={() =>
                    navigate(
                      `/dashboard/messages?doctorId=${appointment.doctorId}`
                    )
                  }
                />
              </div>
            ))
          )}
          {isLoading && (
            <>
              {[...Array(4)].map((_, idx) => (
                <div
                  key={idx}
                  className="border border-gray-200 rounded-2xl p-4 bg-white"
                >
                  <div className="flex items-center gap-4">
                    {/* Doctor Image Skeleton */}
                    <Skeleton className="w-24 h-24 rounded-lg flex-shrink-0" />

                    {/* Doctor Details Skeleton */}
                    <div className="flex-1 min-w-0 space-y-2">
                      <Skeleton className="h-6 w-3/4" />
                      <Skeleton className="h-4 w-1/2" />
                      <Skeleton className="h-4 w-1/3" />
                    </div>

                    {/* Action Button Skeleton */}
                    <Skeleton className="w-14 h-14 rounded-full flex-shrink-0" />
                  </div>
                </div>
              ))}
            </>
          )}
          <div ref={loadMoreRef} className="col-span-1 md:col-span-2 h-10" />
        </div>
      </div>

      <AppointmentDetailsModal
        appointment={selectedAppointment}
        open={isModalOpen}
        onClose={() => {
          setIsModalOpen(false);
          setSelectedAppointment(null);
        }}
      />

      <RescheduleAppointmentModal
        appointment={appointmentToUpdate}
        open={isUpdateModalOpen}
        onClose={() => {
          setIsUpdateModalOpen(false);
          setAppointmentToUpdate(null);
        }}
        onSuccess={handleUpdateSuccess}
      />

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
    </PageWrapper>
  );
}
