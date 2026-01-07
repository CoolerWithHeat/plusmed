import { MoveRight, Search } from "lucide-react";
import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
} from "@/components";
import PageWrapper from "@/components/common/page-wrapper";
import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
} from "@/components/ui/input-group";
// import { Input } from "@/components/ui/input";
import { RatePagination } from "@/components/ui/rate-pagination";
import { initialPaginationParams } from "@/constants/pagination";
import { usePagination } from "@/hooks/pagination/use-pagination";
import { useDebouncedValue } from "@/hooks/use-debounced.value";
import { ClinicsAPI } from "@/services/clinics";
import ClinicsInfo from "./_components/clinics-info";
import { useClinicsStore } from "./_store/clinics-store";

const { useFetchClinicsBySearch } = new ClinicsAPI();

export default function Clinics() {
  const { t } = useTranslation();

  const { setClinics } = useClinicsStore();

  const [searchQuery, setSearchQuery] = useState<string>("");

  const { page, take } = usePagination();

  const [debouncedSearchQuery, cancelDebouncedSearch] = useDebouncedValue(
    searchQuery,
    500,
    { leading: false }
  );

  const { mutateAsync, data, isSuccess, isPending } = useFetchClinicsBySearch();

  useEffect(() => {
    mutateAsync({
      search: debouncedSearchQuery || "",
      page: page || initialPaginationParams.page,
      pageSize: take || initialPaginationParams.pageSize,
      partner: false,
    });
  }, [debouncedSearchQuery, page, take, mutateAsync]);

  useEffect(() => {
    if (isSuccess && data?.object) {
      setClinics(data.object);
    }
  }, [isSuccess, data, setClinics]);

  // handlers
  function handleSearchChange(e: React.ChangeEvent<HTMLInputElement>) {
    setSearchQuery(e.target.value);
  }

  function handleSearchSubmit(e?: React.FormEvent) {
    e?.preventDefault();
    cancelDebouncedSearch(); // instant search
  }

  function handleKeyDown(e: React.KeyboardEvent<HTMLInputElement>) {
    if (e.key === "Enter") {
      handleSearchSubmit();
    }
  }

  return (
    <PageWrapper>
      <div className="container mx-auto  space-y-4 mb-20">
        <Breadcrumb>
          <BreadcrumbList>
            <BreadcrumbItem className="text-sm text-foreground">
              <BreadcrumbLink href="/">
                {t("navigationLinks.home")}
              </BreadcrumbLink>
            </BreadcrumbItem>
            <MoveRight size={12} />
            <BreadcrumbItem className="text-sm text-foreground">
              {t("navigationLinks.clinics")}
            </BreadcrumbItem>
          </BreadcrumbList>
        </Breadcrumb>

        <h2 className="text-xl font-montserrat font-semibold">
          {t("landing-parts.clinics.title")}
        </h2>

        {/* <form onSubmit={handleSearchSubmit} className="relative  ">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />

          <Input
            placeholder={
             
            }
            value={searchQuery}
            onChange={handleSearchChange}
            onKeyDown={handleKeyDown}
            className="pl-10 h-11 rounded-xl bg-muted border-0 focus-visible:ring-0 focus-visible:ring-offset-0"
          />
        </form>
		 */}
        <form onSubmit={handleSearchSubmit} className="w-fit max-w-full">
          <InputGroup
            className=" !bg-[#000D240D] border-none flex items-center justify-center"
            variant="filled"
          >
            <InputGroupInput
              variant="filled"
              placeholder={
                t("common.search.clinicPlaceholder") || "Klinika qidirish"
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

        <ClinicsInfo isLoading={isPending} />

        <RatePagination total={data?.totalPages as number} />
      </div>
    </PageWrapper>
  );
}
