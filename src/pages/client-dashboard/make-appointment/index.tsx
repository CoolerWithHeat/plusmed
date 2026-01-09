import { Search } from "lucide-react";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import { useLocation } from "react-router-dom";
import PageWrapper from "@/components/common/page-wrapper";
import { DynamicBreadcrumbs } from "@/components/dynamic-breadcrumb";
import { EmptyPlaceholder } from "@/components/empty-placeholder";
import CalendarIcon from "@/components/icons/calendar";
import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
} from "@/components/ui/input-group";
import { initialPaginationParams } from "@/constants/pagination";
import { usePagination } from "@/hooks/pagination/use-pagination";
import { useDebouncedValue } from "@/hooks/use-debounced.value";
import { AppointmentsService } from "@/services/_authenticated/appointments";
import { AppointmentCard } from "./_components/appointment-card";
import AppointmentRefiner from "./_components/appointment-refiner";
import { AppointmentStatus } from "./_enums/appointment-status";

const { useFetchAppointments } = new AppointmentsService();

export default function MakeAppointmentPage() {
  const { t } = useTranslation();
  const { page, take } = usePagination();
  const [status, setStatus] = useState<AppointmentStatus>(
    AppointmentStatus.PENDING
  );
  const location = useLocation();

  const [searchQuery, setSearchQuery] = useState<string>("");

  const [_debouncedSearchQuery, cancelDebouncedSearch] = useDebouncedValue(
    searchQuery,
    500,
    {
      leading: false,
    }
  );

  const { data, isLoading } = useFetchAppointments({
    page: page || initialPaginationParams.page,
    pageSize: take || initialPaginationParams.pageSize,
    status,
  });

  function handleSearchChange(event: React.ChangeEvent<HTMLInputElement>) {
    const value = event.target.value;
    setSearchQuery(value);
  }

  function handleSearchSubmit(event?: React.FormEvent) {
    event?.preventDefault();
    cancelDebouncedSearch();
  }

  function handleKeyDown(event: React.KeyboardEvent<HTMLInputElement>) {
    if (event.key === "Enter") {
      handleSearchSubmit();
    }
  }

  return (
    <>
      <div className="mx-3 my-4">
        <DynamicBreadcrumbs
          items={[
            {
              link: location.pathname,
              title: t("navigationLinks.appointment"),
            },
          ]}
        />
      </div>
      <PageWrapper className="bg-background border border-gray-200 p-4 rounded-xl space-y-5 dark:border-zinc-800">
        <div className="flex justify-between gap-2">
          <form onSubmit={handleSearchSubmit} className="relative">
            <InputGroup variant="filled" className="w-fit max-w-full">
              <InputGroupInput
                variant="filled"
                placeholder={t("dashboard.make-appointment.search")}
                value={searchQuery}
                onChange={handleSearchChange}
                onKeyDown={handleKeyDown}
              />
              <InputGroupAddon
                aria-disabled={true}
                onClick={handleSearchSubmit}
              >
                <Search className="cursor-not-allowed" />
              </InputGroupAddon>
            </InputGroup>
          </form>

          <AppointmentRefiner
            defaultTab={AppointmentStatus.PENDING}
            selectedTab={status}
            onTabChange={(value) => setStatus(value)}
          />
        </div>
        {isLoading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4 gap-3">
            <AppointmentCardSkeleton count={5} />
          </div>
        ) : data?.appointmentResponses?.length ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4 gap-3">
            {data.appointmentResponses.map((appointment) => (
              <AppointmentCard
                key={appointment.appointmentId}
                appointment={appointment}
              />
            ))}
          </div>
        ) : (
          <EmptyPlaceholder>
            <EmptyPlaceholder.Icon
              icon={<CalendarIcon className="fill-foreground" />}
            />
            <EmptyPlaceholder.Title>
              {t("dashboard.make-appointment.no-appointments")}
            </EmptyPlaceholder.Title>
            <EmptyPlaceholder.Description>
              {t("dashboard.make-appointment.no-appointments-description")}
            </EmptyPlaceholder.Description>
          </EmptyPlaceholder>
        )}
      </PageWrapper>
    </>
  );
}

interface SkeletonCardProps {
  count?: number;
  className?: string;
}

const AppointmentCardSkeleton: React.FC<SkeletonCardProps> = ({
  count = 1,
  className = "",
}) => {
  const skeletonCards = Array(count).fill(0);

  return (
    <>
      {skeletonCards.map((_, index) => (
        <div
          key={index}
          className={`border border-gray-200 rounded-xl p-3 space-y-3 animate-pulse ${className}`}
        >
          <div className="flex justify-between items-center gap-3">
            {/* Image Skeleton */}
            <div className="w-20 h-20 md:w-20 md:h-20 xl:w-24 xl:h-24 rounded-lg bg-gray-200"></div>

            {/* Content Skeleton */}
            <div className="space-y-2 flex-1">
              <div className="h-5 bg-gray-200 rounded w-3/4"></div>
              <div className="h-4 bg-gray-200 rounded w-1/2"></div>
              <div className="h-4 bg-gray-200 rounded w-1/3"></div>
            </div>

            {/* Button Skeleton */}
            <div className="w-12 h-12 md:w-16 md:h-16 xl:w-12 xl:h-12 bg-gray-200 rounded-full"></div>
          </div>
        </div>
      ))}
    </>
  );
};
