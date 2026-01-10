import PageWrapper from "@/components/common/page-wrapper";
import { DynamicBreadcrumbs } from "@/components/dynamic-breadcrumb";
import { EmptyPlaceholder } from "@/components/empty-placeholder";
import { FullScreenLoader } from "@/components/loader";
import { H4 } from "@/components/typography";
import { Button } from "@/components/ui/button";
import { DatePicker } from "@/components/ui/date-picker/date-picker";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { initialPaginationParams } from "@/constants/pagination";
import { usePagination } from "@/hooks/pagination/use-pagination";
import { PrescriptionsApi } from "@/services/prescriptions";
import { useAuthStore } from "@/stores/auth-store";
import type { IPrescription } from "@/types/_authenticated/patient";
import { Filter, Pill, X } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { useTranslation } from "react-i18next";
import PrescriptionCard from "../patient-info/_components/prescription-card";
import { RatePagination } from "@/components/ui/rate-pagination";

const { useGetPatientPrescriptions, useGetDoctorPrescriptions } =
  new PrescriptionsApi();

export default function PrescriptionsPage() {
  const { t } = useTranslation();

  const { page, take, setPage } = usePagination();
  const {
    auth: { user },
  } = useAuthStore();

  // Filter states
  const [showFilters, setShowFilters] = useState(false);
  const [planFilter, setPlanFilter] = useState("");
  const [patientNameFilter, setPatientNameFilter] = useState("all");
  const [fromDate, setFromDate] = useState<Date | undefined>(undefined);
  const [toDate, setToDate] = useState<Date | undefined>(undefined);

  const params = {
    page: Number(page || initialPaginationParams.page),
    offset: Number(take || initialPaginationParams.pageSize),
  };

  const patientQuery = useGetPatientPrescriptions(params);
  const doctorQuery = useGetDoctorPrescriptions(params);

  const isPatient = user?.role === "patient";

  const { data, isLoading } = isPatient ? patientQuery : doctorQuery;
  
  const currentPage = Math.max(1, Number(page) || 1);

  const allPrescriptions = data?.data ?? [];
  const totalItems = data?.totalSize || 0;

  // Extract unique patient names for doctor view
  const uniquePatientNames = useMemo(() => {
    if (isPatient) return [];
    const names = new Set<string>();
    allPrescriptions.forEach((prescription) => {
      if (prescription.patientName) {
        names.add(prescription.patientName);
      }
    });
    return Array.from(names).sort();
  }, [allPrescriptions, isPatient]);

  // Check if there are active filters
  const hasActiveFilters = useMemo(() => {
    return Boolean(
      planFilter || patientNameFilter !== "all" || fromDate || toDate,
    );
  }, [planFilter, patientNameFilter, fromDate, toDate]);

  // Apply filters to the current page's prescriptions
  const filteredPrescriptions = useMemo(() => {
    return allPrescriptions.filter((prescription: IPrescription) => {
      // Filter by plan/diagnosis
      if (
        planFilter &&
        !prescription.plan?.toLowerCase().includes(planFilter.toLowerCase())
      ) {
        return false;
      }

      // Filter by patient name (doctor only)
      if (
        !isPatient &&
        patientNameFilter !== "all" &&
        prescription.patientName !== patientNameFilter
      ) {
        return false;
      }

      // Filter by date range
      const createdDate = new Date(prescription.createdDate);
      if (fromDate && createdDate < fromDate) {
        return false;
      }
      if (toDate) {
        const endOfDay = new Date(toDate);
        endOfDay.setHours(23, 59, 59, 999);
        if (createdDate > endOfDay) {
          return false;
        }
      }

      return true;
    });
  }, [
    allPrescriptions,
    planFilter,
    patientNameFilter,
    fromDate,
    toDate,
    isPatient,
  ]);

  // Calculate total for pagination
  const paginationTotal = hasActiveFilters 
    ? filteredPrescriptions.length 
    : totalItems;

  const clearFilters = () => {
    setPlanFilter("");
    setPatientNameFilter("all");
    setFromDate(undefined);
    setToDate(undefined);
  };

  // Reset to page 1 when filters change
  useEffect(() => {
    if (hasActiveFilters && currentPage !== 1) {
      setPage("1");
    }
  }, [
    planFilter,
    patientNameFilter,
    fromDate,
    toDate,
    currentPage,
    setPage,
    hasActiveFilters,
  ]);

  if (isLoading) {
    return <FullScreenLoader />;
  }
  
  return (
    <PageWrapper className="space-y-4 py-1">
      <DynamicBreadcrumbs
        items={[
          {
            link: location.pathname,
            title: t("dashboard.prescriptions.title"),
          },
        ]}
      />

      <div className="bg-background p-4 rounded-lg space-y-4">
        <div className="flex justify-between items-center">
          <H4>{t("dashboard.prescriptions.title")}</H4>
          <div className="flex gap-2">
            <Button
              variant="outline"
              size="sm"
              onClick={() => setShowFilters(!showFilters)}
              className="flex items-center gap-2"
            >
              <Filter className="w-4 h-4" />
              {t("common.filters")}
              {hasActiveFilters && (
                <span className="ml-1 px-1.5 py-0.5 text-xs bg-primary text-white rounded-full">
                  {
                    [planFilter, patientNameFilter !== "all", fromDate, toDate].filter(
                      Boolean,
                    ).length
                  }
                </span>
              )}
            </Button>
          </div>
        </div>

        {/* Filters Panel */}
        {showFilters && (
          <div className="p-4 border rounded-lg space-y-4 bg-muted/30">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              {/* Plan/Diagnosis Filter */}
              <div className="space-y-2">
                <label className="text-sm font-medium">
                  {t("dashboard.prescriptions.diagnosisTitle")}
                </label>
                <Input
                  placeholder={t("dashboard.prescriptions.search")}
                  value={planFilter}
                  onChange={(e) => setPlanFilter(e.target.value)}
                  className="w-full"
                />
              </div>

              {/* Patient Name Filter (Doctor only) */}
              {!isPatient && (
                <div className="space-y-2">
                  <label className="text-sm font-medium">
                    {t("dashboard.myPatients.patientName")}
                  </label>
                  <Select value={patientNameFilter} onValueChange={setPatientNameFilter}>
                    <SelectTrigger className="w-full">
                      <SelectValue placeholder={t("common.all")} />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">{t("common.all")}</SelectItem>
                      {uniquePatientNames.map((name) => (
                        <SelectItem key={name} value={name}>
                          {name}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              )}

              {/* From Date Filter */}
              <div className="space-y-2">
                <label className="text-sm font-medium">{t("common.from")}</label>
                <DatePicker
                  selected={fromDate}
                  onSelect={setFromDate}
                  placeholderText={t("common.selectDate")}
                  className="w-full"
                />
              </div>

              {/* To Date Filter */}
              <div className="space-y-2">
                <label className="text-sm font-medium">{t("common.to")}</label>
                <DatePicker
                  selected={toDate}
                  onSelect={setToDate}
                  placeholderText={t("common.selectDate")}
                  className="w-full"
                  calendarDisabled={fromDate ? { before: fromDate } : undefined}
                />
              </div>
            </div>

            {/* Clear Filters Button */}
            {hasActiveFilters && (
              <div className="flex justify-end">
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={clearFilters}
                  className="flex items-center gap-2"
                >
                  <X className="w-4 h-4" />
                  {t("common.clear")}
                </Button>
              </div>
            )}
          </div>
        )}

        {/* Results */}
        {filteredPrescriptions.length === 0 ? (
          <EmptyPlaceholder>
            <EmptyPlaceholder.Icon icon={<Pill />} />
            <EmptyPlaceholder.Title>
              {hasActiveFilters
                ? t("common.noResultsFound")
                : t("dashboard.prescriptions.noPrescriptions")}
            </EmptyPlaceholder.Title>

            <EmptyPlaceholder.Description>
              {hasActiveFilters
                ? t("common.tryAdjustingFilters")
                : t("dashboard.prescriptions.noPrescriptionsDescription")}
            </EmptyPlaceholder.Description>
          </EmptyPlaceholder>
        ) : (
          <>
            <div className="text-sm text-muted-foreground">
              {hasActiveFilters ? (
                <div>
                  {t("common.total")} {filteredPrescriptions.length}
                </div>
              ) : (
                <div>
                  {t("common.total")} {totalItems}
                </div>
              )}
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 xl:grid-cols-4 gap-4">
              {filteredPrescriptions.map((prescription) => (
                <PrescriptionCard
                  key={prescription.id}
                  prescription={prescription}
                  patientName={prescription.patientName}
                />
              ))}
            </div>
            {paginationTotal > 0 && <RatePagination total={paginationTotal} />}
          </>
        )}
      </div>
    </PageWrapper>
  );
}