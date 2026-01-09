import { AxiosError } from "axios";
import { CalendarX } from "lucide-react";
import { useEffect, useMemo, useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import { useNavigate } from "react-router-dom";
import PageWrapper from "@/components/common/page-wrapper";
import { DynamicBreadcrumbs } from "@/components/dynamic-breadcrumb";
import { EmptyPlaceholder } from "@/components/empty-placeholder";
import { H2 } from "@/components/typography";
import { Skeleton } from "@/components/ui/skeleton";
import { useDebouncedValue } from "@/hooks/use-debounced.value";
import { useQueryParamUtils } from "@/hooks/use-query-param-utils";
import { cn } from "@/lib/utils";
import { PatientAppointmentCard } from "@/pages/client-dashboard/general/_components/patient-appointment-card";
import { AppointmentDetailsModal } from "@/pages/client-dashboard/general/_components/appointment-details-modal";
import { AppointmentApi } from "@/services/appointment";
import type { IPatient } from "@/types/_authenticated/patient";
import { formatToYYYYMMDD } from "@/utils/date-format";
import { AppointmentFilterPanel } from "./_components/filter-panel";

const { useGetFilteredAppointmentsInfinite } = new AppointmentApi();

export default function AppointmentsPage() {
  const navigate = useNavigate();
  const { t } = useTranslation();
  const location = window.location;
  const loadMoreRef = useRef<HTMLDivElement | null>(null);
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [selectedAppointment, setSelectedAppointment] =
    useState<IPatient | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const [debouncedSearchQuery, cancelDebouncedSearch] = useDebouncedValue(
    searchQuery,
    500,
    { leading: false }
  );

  const { queryParams } = useQueryParamUtils();

  const filters = useMemo(
    () => ({
      pageSize: 18,
      status: queryParams.status || "all",
      date: queryParams.date
        ? formatToYYYYMMDD(new Date(queryParams.date))
        : undefined,
      searchQuery: debouncedSearchQuery,
    }),
    [debouncedSearchQuery, queryParams]
  );

  const {
    data,
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage,
    isLoading,
    error,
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
        <H2 className="border-none font-montserrat lg:text-xl md:text-lg text-base py-0">
          {t("navigationLinks.appointments", "Appointments")}
        </H2>
        <AppointmentFilterPanel
          searchQuery={searchQuery}
          setSearchQuery={setSearchQuery}
          debouncedSearchQuery={debouncedSearchQuery}
          cancelDebouncedSearch={cancelDebouncedSearch}
        />

        <div
          id="page__main__"
          className={cn(
            "sticky top-0 left-0 w-full",
            "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 mt-4"
          )}
        >
          {!isLoading && appointments.length === 0 ? (
            <div className="col-span-1 sm:col-span-2 lg:col-span-3 xl:col-span-4">
              <EmptyPlaceholder>
                <EmptyPlaceholder.Icon
                  icon={<CalendarX className="size-8" />}
                />
                <EmptyPlaceholder.Title>
                  {t(
                    "dashboard.appointments.no_appointments",
                    "No appointments found"
                  )}
                </EmptyPlaceholder.Title>
                <EmptyPlaceholder.Description>
                  {t(
                    "dashboard.appointments.no_appointments_description",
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
                />
              </div>
            ))
          )}
          {isLoading && (
            <div className="col-span-1 sm:col-span-2 lg:col-span-3 xl:col-span-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
                {[...Array(18)].map((_, idx) => (
                  <div key={idx} className="space-y-3">
                    <Skeleton className="h-56 w-full rounded-xl" />
                  </div>
                ))}
              </div>
            </div>
          )}
          <div
            ref={loadMoreRef}
            className="col-span-1 sm:col-span-2 lg:col-span-3 xl:col-span-4 h-10"
          />
        </div>
      </div>

      {/* Appointment Details Modal */}
      <AppointmentDetailsModal
        appointment={selectedAppointment}
        open={isModalOpen}
        onClose={() => {
          setIsModalOpen(false);
          setSelectedAppointment(null);
        }}
      />
    </PageWrapper>
  );
}
