import { AxiosError } from "axios";
import { MoveRight, Search, UserX } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import { useNavigate } from "react-router-dom";
import { ExpertCard } from "@/components/common/experts-card";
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
import { usePagination } from "@/hooks/pagination/use-pagination";
import { useDebouncedValue } from "@/hooks/use-debounced.value";
import { useQueryParamUtils } from "@/hooks/use-query-param-utils";
import { AuthModalProvider } from "@/providers/auth/auth-modal-provider";
import { DoctorsAPI } from "@/services/docstors";
import { useAuthStore } from "@/stores/auth-store";
import { formatDateDDMMYYYY } from "@/utils/date-format";
import { RefinerDrawer } from "./_components/refiner";
import { SelectProfession } from "./_components/select-profesion";
import { ExpertCardLoadingGrid } from "./_components/specialists-loading";

const { useFetchDoctorsByFilter } = new DoctorsAPI();

const Specialists = () => {
  const navigate = useNavigate();
  const { t } = useTranslation();
  const { addQueryParams, queryParams } = useQueryParamUtils();

  const [selectedProfession, setSelectedProfession] = useState<string>(
    queryParams.profesion
  );
  const [searchQuery, setSearchQuery] = useState<string>("");

  const { page, take } = usePagination();

  const today = new Date();

  const { mutateAsync, data, isPending, error } = useFetchDoctorsByFilter();

  const [debouncedSearchQuery, cancelDebouncedSearch] = useDebouncedValue(
    searchQuery,
    500, // 500ms delay
    { leading: false }
  );

  const {
    auth: { isAuthenticated },
  } = useAuthStore();
  const [showAuthModal, setShowAuthModal] = useState(false);
  const hasShownAuthModal = useRef(false);

  useEffect(() => {
    if (!hasShownAuthModal.current) {
      if (!isAuthenticated) {
        setShowAuthModal(true);
      }
      hasShownAuthModal.current = true;
    }

    if (isAuthenticated && showAuthModal) {
      setShowAuthModal(false);
    }
  }, [isAuthenticated, showAuthModal]);

  // Effect to fetch data when query params change
  useEffect(() => {
    mutateAsync({
      name: debouncedSearchQuery || "", // Use debounced value directly
      pageSize: Number(take),
      isOnline: queryParams.consultation === "online",
      minFee: queryParams.priceFrom ? Number(queryParams.priceFrom) : 0,
      maxFee: queryParams.priceTo ? Number(queryParams.priceTo) : null,
      experience: queryParams.experience ? Number(queryParams.experience) : 0,
      rating: queryParams.rating ? Number(queryParams.rating) : 0,
      sort: queryParams.sort ? Number(queryParams.sort) : 1,
      date: queryParams?.date
        ? formatDateDDMMYYYY(new Date(queryParams?.date))
        : formatDateDDMMYYYY(today),
      page: Number(page),
      specialityCode: queryParams.profession ? [queryParams.profession] : [],
    });
  }, [debouncedSearchQuery, queryParams, page, take, today, mutateAsync]);

  // Effect to sync selected profession with query params
  useEffect(() => {
    setSelectedProfession(queryParams.profession);
  }, [queryParams.profession]);

  // Effect to reset hasShownAuthModal when component mounts (agar kerak bo'lsa)
  useEffect(() => {
    return () => {
      // Komponent unmount bo'lganda reset qilish
      hasShownAuthModal.current = false;
    };
  }, []);

  function onValueChange(value: string) {
    addQueryParams({ profession: value });
    setSelectedProfession(value);
  }

  function handleSearchChange(event: React.ChangeEvent<HTMLInputElement>) {
    const value = event.target.value;
    setSearchQuery(value);
    // Debounced search will trigger API call automatically
  }

  function handleSearchSubmit(event?: React.FormEvent) {
    event?.preventDefault();
    // Cancel any pending debounced updates and immediately trigger search
    cancelDebouncedSearch();
    // No need to update query params, just trigger refetch
  }

  function handleKeyDown(event: React.KeyboardEvent<HTMLInputElement>) {
    if (event.key === "Enter") {
      handleSearchSubmit();
    }
  }

  function clearSearch() {
    setSearchQuery("");
    cancelDebouncedSearch();
  }

  // Handle loading state first
  if (isPending) {
    return (
      <section className="container mx-auto  space-y-4 py-10 ">
        <div className="flex flex-col gap-4">
          <Breadcrumb>
            <BreadcrumbList>
              <BreadcrumbItem className="text-sm text-foreground">
                <BreadcrumbLink href="/">
                  {t("navigationLinks.home")}
                </BreadcrumbLink>
              </BreadcrumbItem>
              <MoveRight size={12} />
              <BreadcrumbItem className="text-sm text-foreground">
                {t("navigationLinks.doctors")}
              </BreadcrumbItem>
            </BreadcrumbList>
          </Breadcrumb>

          <H2 className="border-none font-montserrat lg:text-xl md:text-lg text-base py-0">
            {t("landing-parts.specialists.all-specialists")}
          </H2>
        </div>

        <form
          onSubmit={handleSearchSubmit}
          className="flex flex-col lg:items-center lg:flex-row justify-between gap-2 w-full container pl-0"
        >
          <InputGroup
            variant="filled"
            aria-disabled={true}
            className="w-fit max-w-full"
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
            <InputGroupAddon aria-disabled={true} onClick={handleSearchSubmit}>
              <Search className="cursor-not-allowed" />
            </InputGroupAddon>
          </InputGroup>
          <div className="flex items-center gap-3 flex-shrink-0">
            <SelectProfession
              value={selectedProfession}
              defaultValue={queryParams.profession}
              onValueChange={(value) => onValueChange(value)}
            />
            <RefinerDrawer isLoading={true} />
          </div>
        </form>

        <ExpertCardLoadingGrid count={12} />
      </section>
    );
  }

  // Handle error state
  if ((error as unknown as AxiosError) instanceof AxiosError) {
    throw new Error("An error occurred !");
  }

  // Handle empty data state
  if (!data?.doctorList?.length) {
    return (
      <section className="overflow-hidden py-5">
        <div className="container mx-auto space-y-4">
          <div className="flex flex-col gap-4">
            <Breadcrumb>
              <BreadcrumbList>
                <BreadcrumbItem className="text-sm text-foreground">
                  <BreadcrumbLink href="/">
                    {t("navigationLinks.home")}
                  </BreadcrumbLink>
                </BreadcrumbItem>
                <MoveRight size={12} />
                <BreadcrumbItem className="text-sm text-foreground">
                  {t("navigationLinks.doctors")}
                </BreadcrumbItem>
              </BreadcrumbList>
            </Breadcrumb>

            <H2 className="border-none font-montserrat lg:text-xl md:text-lg text-base py-0">
              {t("landing-parts.specialists.all-specialists")}
            </H2>
          </div>

          <form
            onSubmit={handleSearchSubmit}
            className="flex flex-col lg:items-center lg:flex-row justify-between gap-2 w-full container pl-0"
          >
            <InputGroup variant="filled" className="w-fit max-w-full">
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
            <div className="flex items-center gap-3 flex-shrink-0">
              <SelectProfession
                value={selectedProfession}
                defaultValue={queryParams.profession}
                onValueChange={(value) => onValueChange(value)}
              />
              <RefinerDrawer isLoading={false} />
            </div>
          </form>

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
                className="mt-4 px-4 py-2 text-sm bg-primary text-primary-foreground rounded-md hover:bg-primary/90 transition-colors"
              >
                {t("common.search.clearSearch") || "Qidiruvni tozalash"}
              </button>
            )}
          </EmptyPlaceholder>
        </div>
      </section>
    );
  }

  return (
    <AuthModalProvider>
      <section className="overflow-hidden py-8">
        <div className="container mx-auto space-y-4">
          <div className="flex flex-col gap-4">
            <Breadcrumb>
              <BreadcrumbList>
                <BreadcrumbItem className="text-sm text-foreground">
                  <BreadcrumbLink href="/">
                    {t("navigationLinks.home")}
                  </BreadcrumbLink>
                </BreadcrumbItem>
                <MoveRight size={12} />
                <BreadcrumbItem className="text-sm text-foreground">
                  {t("navigationLinks.doctors")}
                </BreadcrumbItem>
              </BreadcrumbList>
            </Breadcrumb>

            <H2 className="border-none font-montserrat lg:text-xl md:text-lg text-base py-0">
              {t("landing-parts.specialists.all-specialists")}
            </H2>
          </div>

          <form
            onSubmit={handleSearchSubmit}
            className="flex flex-col lg:items-center lg:flex-row justify-between gap-2 w-full container pl-0"
          >
            <InputGroup variant="filled" className="w-fit max-w-full">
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
            <div className="flex items-center gap-3 flex-shrink-0">
              <SelectProfession
                value={selectedProfession}
                defaultValue={queryParams.profession}
                onValueChange={(value) => onValueChange(value)}
              />
              <RefinerDrawer isLoading={false} />
            </div>
          </form>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
            {data?.doctorList?.map((expert) => (
              <ExpertCard
                key={expert.id}
                actions={{
                  onChat: (id) => console.log("Chat:", id),
                  onCall: (id) => console.log("Call:", id),
                }}
                onClick={() => navigate(`/specialists/${expert.id}`)}
                className="border border-[rgba(0, 13, 36, 0.1)]"
                expertInfo={expert}
              />
            ))}
          </div>
        </div>
      </section>
    </AuthModalProvider>
  );
};

export default Specialists;
