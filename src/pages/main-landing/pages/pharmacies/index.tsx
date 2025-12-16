import { AxiosError } from "axios";
import { MoveRight } from "lucide-react";
import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
} from "@/components";
import { RatePagination } from "@/components/ui/rate-pagination";
import { initialPaginationParams } from "@/constants/pagination";
import { usePagination } from "@/hooks/pagination/use-pagination";
import { useQueryParamUtils } from "@/hooks/use-query-param-utils";
import { PharmaciesAPI } from "@/services/pharmacies";
import PharmaciesRefiner from "./_components/pharmacies-refiner";
import PharmacyList from "./_components/pharmacy-list";

const { useFetchPharmaciesBySearch } = new PharmaciesAPI();

export default function Pharmacies() {
  const { t } = useTranslation();
  const { queryParams } = useQueryParamUtils();
  const { page, take } = usePagination();
  const [searchQuery, setSearchQuery] = useState<string>("");

  const { mutateAsync, data, isPending, error } = useFetchPharmaciesBySearch();

  // Effect to fetch data when query params change
  useEffect(() => {
    const fetchData = async () => {
      try {
        await mutateAsync({
          name: searchQuery || "",
          page: page || initialPaginationParams.page,
          pageSize: take || initialPaginationParams.pageSize,
          regionSlug: queryParams.regionSlug,
        });
      } catch (err) {
        console.error("Error fetching pharmacies:", err);
      }
    };

    fetchData();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [searchQuery, queryParams.regionSlug, page, take]);

  // Handle error state
  if ((error as unknown as AxiosError) instanceof AxiosError) {
    throw new Error("An error occurred while fetching pharmacies!");
  }

  return (
    <div className="py-8">
      <div className="container mx-auto space-y-4">
        <div className="*:my-2">
          <Breadcrumb>
            <BreadcrumbList>
              <BreadcrumbItem className="text-sm text-foreground">
                <BreadcrumbLink href="/">
                  {t("navigationLinks.home")}
                </BreadcrumbLink>
              </BreadcrumbItem>
              <MoveRight size={12} />
              <BreadcrumbItem className="text-sm text-foreground">
                <BreadcrumbLink href="/pharmacies">
                  {t("navigationLinks.pharmacies")}
                </BreadcrumbLink>
              </BreadcrumbItem>
            </BreadcrumbList>
          </Breadcrumb>
        </div>
        <h2 className="text-foreground text-xl font-semibold font-montserrat ">
          {t("landing-parts.pharmacies.title")}
        </h2>
        <PharmaciesRefiner onSearch={setSearchQuery} />
        <PharmacyList pharmacies={data?.object || []} isLoading={isPending} />
        <RatePagination total={data?.totalPages || 0} />
      </div>
    </div>
  );
}
