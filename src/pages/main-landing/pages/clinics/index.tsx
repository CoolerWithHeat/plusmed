import { Search } from "lucide-react";
import { useDeferredValue, useEffect, useRef, useState } from "react";
import { Input } from "@/components/ui/input";
import { RatePagination } from "@/components/ui/rate-pagination";
import { initialPaginationParams } from "@/constants/pagination";
import { usePagination } from "@/hooks/pagination/use-pagination";
import { ClinicsAPI } from "@/services/clinics";
import ClinicsInfo from "./_components/clinics-info";
import { useClinicsStore } from "./_store/clinics-store";
import { useTranslation } from "react-i18next";

const { useFetchClinicsBySearch } = new ClinicsAPI();

export default function Clinics() {
    const { t } = useTranslation();
  const { setClinics } = useClinicsStore();

  const abortControllerRef = useRef<AbortController | null>(null);
  const { page, take } = usePagination();

  const [searchTerm, setSearchTerm] = useState<string | undefined>(undefined);

  // Effective search term
  const effectiveSearch = searchTerm === undefined ? "" : searchTerm;
  const deferredQuery = useDeferredValue(effectiveSearch);

  const { mutateAsync, data, error, isSuccess, isPending } =
    useFetchClinicsBySearch();

  useEffect(() => {
    const controller = new AbortController();
    abortControllerRef.current = controller;

    // Fetch clinics when search term or pagination changes
    const fetchClinics = async () => {
      try {
        await mutateAsync({
          search: deferredQuery,
          page: page || initialPaginationParams.page,
          pageSize: take || initialPaginationParams.pageSize,
          partner: false,
        });
      } catch (err) {
        // Ignore abort errors
        if (err instanceof DOMException && err.name === "AbortError") {
          return;
        }
        // Handle other errors
        console.error("Failed to fetch clinics:", err);
      }
    };

    fetchClinics();

    // Abort the previous request
    return () => {
      controller.abort();
    };
  }, [deferredQuery, page, take, mutateAsync]);

  useEffect(() => {
    // Cleanup the abort controller
    return () => {
      if (abortControllerRef.current) {
        abortControllerRef.current.abort();
      }
    };
  }, []);

  useEffect(() => {
    const fetchData = async () => {
      try {
        await mutateAsync({
          search: deferredQuery,
          page,
          pageSize: take,
          partner: false,
        });
      } catch (err) {
        console.error("Error fetching clinics:", err);
      }
    };

    const timer = setTimeout(() => {
      fetchData();
    }, 300);

    return () => clearTimeout(timer);
  }, [deferredQuery, mutateAsync]);

  useEffect(() => {
    if (isSuccess && data?.object) {
      setClinics(data.object);
    }
  }, [isSuccess, data, setClinics]);

  return (
    <div className="container mx-auto py-8 space-y-8">
     
      <h2 className="text-xl font-montserrat font-semibold">
       {t("landing-parts.clinics.title")}
      </h2>

      <div className="relative w-[324px]">
        <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
        <Input
          placeholder="Klinika qidirish"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="pl-10 h-11 rounded-xl bg-muted border-0 focus-visible:ring-0 focus-visible:ring-offset-0"
        />
      </div>

      <ClinicsInfo />

      <RatePagination total={data?.totalPages as number} />
    </div>
  );
}
