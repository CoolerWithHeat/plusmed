import { AxiosError } from "axios";
import { MoveRight, Search, UserX } from "lucide-react";
import { useEffect, useMemo, useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import { useNavigate } from "react-router-dom";
import { AuthModal } from "@/components/auth-require/auth-dialog";
import CallSpecialties from "@/components/common/call-specialities";
import { ExpertCard } from "@/components/common/experts-card";
import PageWrapper from "@/components/common/page-wrapper";
import { EmptyPlaceholder } from "@/components/empty-placeholder";
import { H2 } from "@/components/typography";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
} from "@/components/ui/breadcrumb";
import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
} from "@/components/ui/input-group";
import { RatePagination } from "@/components/ui/rate-pagination";
import { usePagination } from "@/hooks/pagination/use-pagination";
import { useDebouncedValue } from "@/hooks/use-debounced.value";
import { useQueryParamUtils } from "@/hooks/use-query-param-utils";
import { AuthModalProvider } from "@/providers/auth/auth-modal-provider";
import { DoctorsAPI } from "@/services/doctors";
import { SpecialitiesAPI } from "@/services/specialities";
import { useAuthStore } from "@/stores/auth-store";
import type { Doctor } from "@/types/doctor";
import { formatDateDDMMYYYY } from "@/utils/date-format";
import { RefinerDrawer } from "./_components/refiner";
import { SelectProfession } from "./_components/select-profesion";
import { ExpertCardLoadingGrid } from "./_components/specialists-loading";

const { useFetchDoctorsByFilter } = new DoctorsAPI();
const { useGetDoctorSpecialities } = new SpecialitiesAPI();

const Specialists = () => {
  const navigate = useNavigate();
  const { t } = useTranslation();
  const { addQueryParams, queryParams } = useQueryParamUtils();

  const [searchQuery, setSearchQuery] = useState<string>(
    queryParams.name || ""
  );
  const [showAuthModal, setShowAuthModal] = useState(false);
  const [selectedDoctor, setSelectedDoctor] = useState<Doctor | null>(null);
  const [isCallSpecialtiesOpen, setIsCallSpecialtiesOpen] =
    useState<boolean>(false);

  const { page, take } = usePagination();

  const { mutateAsync, data, isPending, error } = useFetchDoctorsByFilter();

  // Fetch specialties to get the name of the selected specialty
  const { data: doctorSpecialities } = useGetDoctorSpecialities();

  const [debouncedSearchQuery, cancelDebouncedSearch] = useDebouncedValue(
    searchQuery,
    500,
    { leading: false }
  );

  const {
    auth: { isAuthenticated },
  } = useAuthStore();
  const hasShownAuthModal = useRef(false);

  // Memoize today to avoid recreating on every render
  const today = useMemo(() => new Date(), []);

  const selectedProfession = queryParams.profession || "";

  const selectedSpecialtyName = useMemo(() => {
    if (!selectedProfession || !doctorSpecialities?.data) {
      return null;
    }
    const specialty = doctorSpecialities.data.find(
      (spec) => spec.value === selectedProfession
    );
    return specialty?.label || null;
  }, [selectedProfession, doctorSpecialities]);

  useEffect(() => {
    if (!hasShownAuthModal.current && !isAuthenticated) {
      hasShownAuthModal.current = true;
    }
  }, [isAuthenticated]);

  // Memoize the fetch parameters to prevent unnecessary re-fetches
  const fetchParams = useMemo(
    () => ({
      name: debouncedSearchQuery || "",
      pageSize: Number(take),
      isOnline:
        queryParams.consultation === "online"
          ? true
          : queryParams.consultation === "offline"
          ? false
          : null,
      minFee: queryParams.priceFrom
        ? Number(queryParams.priceFrom.toString().replace(/,/g, ""))
        : 0,
      maxFee: queryParams.priceTo
        ? Number(queryParams.priceTo.toString().replace(/,/g, ""))
        : null,
      experience: queryParams.experience ? Number(queryParams.experience) : 0,
      rating: queryParams.rating ? Number(queryParams.rating) : 0,
      sort: queryParams.sort ? Number(queryParams.sort) : 1,
      date: queryParams?.date
        ? formatDateDDMMYYYY(new Date(queryParams?.date))
        : formatDateDDMMYYYY(today),
      page: Number(page),
      speciality:
        queryParams.profession && queryParams.profession.trim() !== ""
          ? [queryParams.profession]
          : [],
    }),
    [debouncedSearchQuery, queryParams, page, take, today]
  );

  useEffect(() => {
    mutateAsync(fetchParams);
  }, [fetchParams]);

  function onValueChange(value: string) {
    const params: Record<string, string | undefined> = {};

    if (value === "__clear__") {
      params.profession = undefined;
    } else {
      params.profession = value;
    }

    // Reset to page 1 if not already there
    if (String(page) !== "1") {
      params.page = "1";
    }

    addQueryParams(params);
  }

  function handleSearchChange(event: React.ChangeEvent<HTMLInputElement>) {
    const value = event.target.value;
    setSearchQuery(value);
  }

  // Update URL params when debounced search query changes
  useEffect(() => {
    const params: Record<string, string | undefined> = {};

    if (debouncedSearchQuery.trim()) {
      params.name = debouncedSearchQuery;
    } else {
      params.name = undefined;
    }

    // Reset to page 1 if not already there
    if (String(page) !== "1") {
      params.page = "1";
    }

    addQueryParams(params);
  }, [debouncedSearchQuery]);

  function handleSearchSubmit(event?: React.FormEvent) {
    event?.preventDefault();
    cancelDebouncedSearch();
  }

  function handleKeyDown(event: React.KeyboardEvent<HTMLInputElement>) {
    if (event.key === "Enter") {
      handleSearchSubmit();
    }
  }

  function clearSearch() {
    setSearchQuery("");
    cancelDebouncedSearch();
    addQueryParams({ name: undefined });
  }

  const handleChat = (id: number) => {
    if (!isAuthenticated) {
      setShowAuthModal(true);
      return;
    }

    navigate({
      pathname: "/dashboard/messages",
      search: `?doctorId=${id}`,
    });
  };

  const handleCall = (id: number) => {
    if (!isAuthenticated) {
      setShowAuthModal(true);
      return;
    }
    const doctor = data?.doctorList?.find((d) => d.id === id);
    if (doctor) {
      setSelectedDoctor(doctor as Doctor);
      setIsCallSpecialtiesOpen(true);
    }
  };

  // Handle loading state first
  if (isPending) {
    return (
      <PageWrapper className="container mx-auto space-y-4 mb-20">
        <div className="flex flex-col gap-4">
          <Breadcrumb>
            <BreadcrumbList>
              <BreadcrumbItem className="text-sm text-foreground">
                <BreadcrumbLink href="/">
                  {t("navigationLinks.home")}
                </BreadcrumbLink>
              </BreadcrumbItem>
              <MoveRight size={12} />
              {selectedSpecialtyName ? (
                <>
                  <BreadcrumbItem className="text-sm text-foreground">
                    <BreadcrumbLink href="/specialists">
                      {t("navigationLinks.doctors")}
                    </BreadcrumbLink>
                  </BreadcrumbItem>
                  <MoveRight size={12} />
                  <BreadcrumbItem className="text-sm text-foreground">
                    {selectedSpecialtyName}
                  </BreadcrumbItem>
                </>
              ) : (
                <BreadcrumbItem className="text-sm text-foreground">
                  {t("navigationLinks.doctors")}
                </BreadcrumbItem>
              )}
            </BreadcrumbList>
          </Breadcrumb>

          <H2 className="border-none font-montserrat lg:text-xl md:text-lg text-base py-0">
            {t("landing-parts.specialists.all-specialists")}
          </H2>
        </div>

        <div className="flex lg:items-center lg:flex-row justify-between gap-2 w-full container pl-0">
          <form onSubmit={handleSearchSubmit} className="w-fit max-w-full">
            <InputGroup
              variant="filled"
              aria-disabled={true}
              className="!bg-[#000D240D] border-none flex items-center justify-center"
            >
              <InputGroupInput
                disabled={true}
                variant="filled"
                placeholder={
                  t("landing-parts.specialists.search-doctor") ||
                  "Shifokor qidirish"
                }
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

          <div className="flex items-center gap-3 flex-shrink-0">
            <SelectProfession
              value={selectedProfession}
              defaultValue={queryParams.profession}
              onValueChange={(value) => onValueChange(value)}
            />
            <RefinerDrawer isLoading={true} />
          </div>
        </div>

        <ExpertCardLoadingGrid count={12} />
      </PageWrapper>
    );
  }

  // Handle error state
  if ((error as unknown as AxiosError) instanceof AxiosError) {
    throw new Error("An error occurred !");
  }

  // Handle empty data state
  if (!data?.doctorList?.length) {
    return (
      <PageWrapper className="overflow-hidden py-5">
        <div className="container mx-auto space-y-4 mb-20">
          <div className="flex flex-col gap-4">
            <Breadcrumb>
              <BreadcrumbList>
                <BreadcrumbItem className="text-sm text-foreground">
                  <BreadcrumbLink href="/">
                    {t("navigationLinks.home")}
                  </BreadcrumbLink>
                </BreadcrumbItem>
                <MoveRight size={12} />
                {selectedSpecialtyName ? (
                  <>
                    <BreadcrumbItem className="text-sm text-foreground">
                      <BreadcrumbLink href="/specialists">
                        {t("navigationLinks.doctors")}
                      </BreadcrumbLink>
                    </BreadcrumbItem>
                    <MoveRight size={12} />
                    <BreadcrumbItem className="text-sm text-foreground">
                      {selectedSpecialtyName}
                    </BreadcrumbItem>
                  </>
                ) : (
                  <BreadcrumbItem className="text-sm text-foreground">
                    {t("navigationLinks.doctors")}
                  </BreadcrumbItem>
                )}
              </BreadcrumbList>
            </Breadcrumb>

            <H2 className="border-none font-montserrat lg:text-xl md:text-lg text-base py-0">
              {t("landing-parts.specialists.all-specialists")}
            </H2>
          </div>

          <div className="flex flex-col lg:items-center lg:flex-row justify-between gap-2 w-full container pl-0">
            <form onSubmit={handleSearchSubmit} className="w-fit max-w-full">
              <InputGroup
                variant="filled"
                className="!bg-[#000D240D] border-none flex items-center justify-center"
              >
                <InputGroupInput
                  variant="filled"
                  placeholder={
                    t("landing-parts.specialists.search-doctor") ||
                    "Shifokor qidirish"
                  }
                  value={searchQuery}
                  onChange={handleSearchChange}
                  onKeyDown={handleKeyDown}
                />
                <InputGroupAddon onClick={handleSearchSubmit}>
                  <Search className="cursor-pointer" />
                </InputGroupAddon>
              </InputGroup>
            </form>
            <div className="flex items-center gap-3 flex-shrink-0">
              <SelectProfession
                value={selectedProfession}
                defaultValue={queryParams.profession}
                onValueChange={(value) => onValueChange(value)}
              />
              <RefinerDrawer isLoading={false} />
            </div>
          </div>
          <EmptyPlaceholder>
            <EmptyPlaceholder.Icon icon={<UserX />} />
            <EmptyPlaceholder.Title>
              {searchQuery
                ? t("landing-parts.specialists.no-doctors-search") ||
                  "Hech qanday shifokor topilmadi"
                : t("landing-parts.specialists.no-doctors")}
            </EmptyPlaceholder.Title>
            <EmptyPlaceholder.Description>
              {searchQuery
                ? t(
                    "landing-parts.specialists.no-doctors-search-description"
                  ) ||
                  `${searchQuery} uchun hech qanday natija topilmadi. Boshqa so'rov bilan urinib ko'ring.`
                : t("landing-parts.specialists.no-doctors-description")}
            </EmptyPlaceholder.Description>
            {searchQuery && (
              <button
                type="button"
                onClick={clearSearch}
                className="mt-4 px-4 py-2 text-sm bg-primary text-primary-foreground rounded-md hover:bg-red-400 transition-colors"
              >
                {t("common.search.clearSearch") || "Qidiruvni tozalash"}
              </button>
            )}
          </EmptyPlaceholder>
        </div>
      </PageWrapper>
    );
  }

  return (
    <AuthModalProvider>
      <PageWrapper className="overflow-hidden py-8">
        <div className="container mx-auto space-y-4 mb-20">
          <div className="flex flex-col gap-4">
            <Breadcrumb>
              <BreadcrumbList>
                <BreadcrumbItem className="text-sm text-foreground">
                  <BreadcrumbLink href="/">
                    {t("navigationLinks.home")}
                  </BreadcrumbLink>
                </BreadcrumbItem>
                <MoveRight size={12} />
                {selectedSpecialtyName ? (
                  <>
                    <BreadcrumbItem className="text-sm text-foreground">
                      <BreadcrumbLink href="/specialists">
                        {t("navigationLinks.doctors")}
                      </BreadcrumbLink>
                    </BreadcrumbItem>
                    <MoveRight size={12} />
                    <BreadcrumbItem className="text-sm text-foreground">
                      {selectedSpecialtyName}
                    </BreadcrumbItem>
                  </>
                ) : (
                  <BreadcrumbItem className="text-sm text-foreground">
                    {t("navigationLinks.doctors")}
                  </BreadcrumbItem>
                )}
              </BreadcrumbList>
            </Breadcrumb>

            <H2 className="border-none font-montserrat lg:text-xl md:text-lg text-base py-0">
              {t("landing-parts.specialists.all-specialists")}
            </H2>
          </div>

          <div className="flex flex-col lg:items-center lg:flex-row justify-between gap-2 w-full container pl-0">
            <form onSubmit={handleSearchSubmit} className="w-fit max-w-full">
              <InputGroup
                variant="filled"
                className="!bg-[#000D240D] border-none flex items-center justify-center"
              >
                <InputGroupInput
                  variant="filled"
                  placeholder={
                    t("landing-parts.specialists.search-doctor") ||
                    "Shifokor qidirish"
                  }
                  value={searchQuery}
                  onChange={handleSearchChange}
                  onKeyDown={handleKeyDown}
                />
                <InputGroupAddon onClick={handleSearchSubmit}>
                  <Search className="cursor-pointer" />
                </InputGroupAddon>
              </InputGroup>
            </form>
            <div className="flex items-center gap-3 flex-shrink-0">
              <SelectProfession
                value={selectedProfession}
                defaultValue={queryParams.profession}
                onValueChange={(value) => onValueChange(value)}
              />
              <RefinerDrawer isLoading={false} />
            </div>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
            {data?.doctorList?.map((expert) => (
              <ExpertCard
                key={expert.id}
                actions={{
                  onChat: (id) =>
                    navigate(`/dashboard/messages?doctorId=${id}`),
                  onCall: (id) => handleCall(id),
                }}
                onClick={() => navigate(`/specialists/${expert.id}`)}
                className="border border-[rgba(0, 13, 36, 0.1)]"
                expertInfo={expert}
              />
            ))}
          </div>
          <RatePagination total={data.totalElements} />
          <AuthModal open={showAuthModal} onOpenChange={setShowAuthModal} />
          <CallSpecialties
            dialogValues={{
              open: isCallSpecialtiesOpen,
              setOpen: setIsCallSpecialtiesOpen,
            }}
            specialties={selectedDoctor as Doctor}
          />
        </div>
      </PageWrapper>
    </AuthModalProvider>
  );
};

export default Specialists;
