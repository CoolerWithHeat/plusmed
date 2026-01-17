import CallSpecialties from "@/components/common/call-specialities";
import { ExpertCard } from "@/components/common/experts-card";
import PageWrapper from "@/components/common/page-wrapper";
import { DynamicBreadcrumbs } from "@/components/dynamic-breadcrumb";
import { EmptyPlaceholder } from "@/components/empty-placeholder";
import { H2 } from "@/components/typography";
import { useDebouncedValue } from "@/hooks/use-debounced.value";
import { useQueryParamUtils } from "@/hooks/use-query-param-utils";
import { cn } from "@/lib/utils";
import { ExpertCardLoadingGrid } from "@/pages/main-landing/pages/specialists/_components/specialists-loading";
import { DoctorsAPI } from "@/services/doctors";
import type { Doctor } from "@/types/doctor";
import { formatDateDDMMYYYY } from "@/utils/date-format";
import { AxiosError } from "axios";
import { Stethoscope } from "lucide-react";
import { useEffect, useMemo, useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import { useNavigate } from "react-router-dom";
import { SpecialistFilterPanel } from "./_components/filter-panel";

const { useFetchDoctorsByFilterInfiniteScroll } = new DoctorsAPI();

export default function DoctorsPage() {
  const navigate = useNavigate();
  const { t } = useTranslation();
  const loadMoreRef = useRef<HTMLDivElement | null>(null);
  const [searchQuery, setSearchQuery] = useState<string>("");

  const [debouncedSearchQuery, cancelDebouncedSearch] = useDebouncedValue(
    searchQuery,
    500,
    { leading: false },
  );

  const [selectedDoctor, setSelectedDoctor] = useState<Doctor | null>(null);
  const [isCallSpecialtiesOpen, setIsCallSpecialtiesOpen] =
    useState<boolean>(false);
  const { queryParams } = useQueryParamUtils();

  const selectedProfessions = useMemo(() => {
    if (!queryParams.profession) return [];
    try {
      const decoded = decodeURIComponent(queryParams.profession);
      return decoded
        .split(",")
        .filter(Boolean)
        .map((s) => s.trim());
    } catch (error) {
      console.error("Error decoding profession param:", error);
      return [];
    }
  }, [queryParams.profession]);

  const filters = useMemo(
    () => ({
      name: debouncedSearchQuery,
      pageSize: 18,
      page: 1,
      isOnline:
        queryParams.consultation === "online"
          ? true
          : queryParams.consultation === "offline"
            ? false
            : null,
      minFee: 0,
      maxFee: null,
      experience: 0,
      rating: 0,
      sort: 1,
      date: formatDateDDMMYYYY(new Date()),
      speciality: selectedProfessions.length === 1 ? selectedProfessions : [],
    }),
    [debouncedSearchQuery, queryParams, selectedProfessions],
  );

  const {
    data,
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage,
    isLoading,
    error,
  } = useFetchDoctorsByFilterInfiniteScroll(filters);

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
      },
    );

    observer.observe(loadMoreRef.current);

    return () => {
      observer.disconnect();
    };
  }, [fetchNextPage, hasNextPage, isFetchingNextPage]);

  const allDoctors = data?.pages.flatMap((page) => page.doctorList) ?? [];

  const doctors = useMemo(() => {
    if (selectedProfessions.length <= 1) {
      return allDoctors;
    }

    return allDoctors.filter((doctor) => {
      if (
        !doctor ||
        !doctor.specialityCodes ||
        doctor.specialityCodes.length === 0
      ) {
        return false;
      }

      return doctor.specialityCodes.some((code) =>
        selectedProfessions.some(
          (profession) =>
            code.toLowerCase() === profession.toLowerCase() ||
            code.toLowerCase().includes(profession.toLowerCase()) ||
            profession.toLowerCase().includes(code.toLowerCase()),
        ),
      );
    });
  }, [allDoctors, selectedProfessions]);

  function onCall(doctorId: number) {
    const selectedDoctor = doctors.find((doctor) => doctor?.id === doctorId);
    setSelectedDoctor(selectedDoctor as Doctor);
    setIsCallSpecialtiesOpen(true);
  }

  if ((error as unknown as AxiosError) instanceof AxiosError) {
    throw new Error("An error occurred !");
  }

  return (
    <PageWrapper className="relative space-y-4">
      <DynamicBreadcrumbs
        items={[
          {
            link: location.pathname,
            title: t("navigationLinks.doctors"),
          },
        ]}
      />
      <div className="space-y-4 bg-background rounded-lg p-4 mb-20">
        <H2 className="border-none font-montserrat lg:text-xl md:text-lg text-base py-0">
          {t("navigationLinks.doctors")}
        </H2>
        <SpecialistFilterPanel
          searchQuery={searchQuery}
          setSearchQuery={setSearchQuery}
          cancelDebouncedSearch={cancelDebouncedSearch}
        />
        <div
          id="page__main__"
          className={cn(
            "sticky top-0 left-0 w-full",
            "grid grid-cols-3 md:grid-cols-6 lg:grid-cols-9 gap-4 mt-4",
          )}
        >
          {!isLoading && doctors.length === 0 ? (
            <div className="col-span-3 md:col-span-6 lg:col-span-9">
              <EmptyPlaceholder>
                <EmptyPlaceholder.Icon
                  icon={<Stethoscope className="size-6" />}
                />
                <EmptyPlaceholder.Title>
                  {t("dashboard.myDoctors.no-doctors")}
                </EmptyPlaceholder.Title>
                <EmptyPlaceholder.Description>
                  {t("dashboard.myDoctors.no-doctors-description")}
                </EmptyPlaceholder.Description>
              </EmptyPlaceholder>
            </div>
          ) : (
            doctors?.map((specialist) => (
              <div className="col-span-3" key={specialist?.id}>
                <ExpertCard
                  expertInfo={specialist as Doctor}
                  className="border border-[rgba(0, 13, 36, 0.1)]"
                  onClick={() =>
                    navigate(`/dashboard/doctors/${specialist?.id}`)
                  }
                  actions={{
                    onChat: (id) =>
                      navigate(`/dashboard/messages?doctorId=${id}`),
                    onCall: (id) => onCall(id),
                  }}
                />
              </div>
            ))
          )}
          {isLoading && (
            <div className="col-span-3 md:col-span-6 lg:col-span-9">
              <ExpertCardLoadingGrid count={18} />
            </div>
          )}
          <div
            ref={loadMoreRef}
            className="col-span-3 md:col-span-6 lg:col-span-9 h-10"
          />
        </div>
      </div>
      <CallSpecialties
        dialogValues={{
          open: isCallSpecialtiesOpen,
          setOpen: setIsCallSpecialtiesOpen,
        }}
        specialties={selectedDoctor as Doctor}
      />
    </PageWrapper>
  );
}
