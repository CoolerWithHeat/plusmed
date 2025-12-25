import { Button } from "@/components";
import PageWrapper from "@/components/common/page-wrapper";
import { DynamicBreadcrumbs } from "@/components/dynamic-breadcrumb";
import type { ExtendedColumnDef } from "@/components/types/data-table";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { DataTable } from "@/components/ui/data-table";
import { RatePagination } from "@/components/ui/rate-pagination";
import { initialPaginationParams } from "@/constants/pagination";
import { usePagination } from "@/hooks/pagination/use-pagination";
import { PatientsService } from "@/services/_authenticated/patients";
import type { IPatient } from "@/types/_authentificated/patient";
import { MinusIcon, Users } from "lucide-react";
import { useMemo } from "react";
import { useTranslation } from "react-i18next";
import {
  formatPhoneNumberIntl,
  isValidPhoneNumber,
} from "react-phone-number-input";
import { useLocation } from "react-router-dom";

const { useFetchMyPatients } = new PatientsService();

export default function PatientsPage() {
  const { t } = useTranslation();
  const location = useLocation();
  const { page, take } = usePagination();

  const { data, isPending } = useFetchMyPatients({
	page: page || initialPaginationParams.page,
	offset: take || initialPaginationParams.pageSize,
  });

const currentPage = Math.max(1, Number(page) || 1);
const pageSize = Math.max(1, Number(take) || Number(initialPaginationParams.pageSize));

  const allPatients = useMemo<IPatient[]>(
    () => data?.appointmentResponses || [],
    [data]
  );

  const total = allPatients.length;

  const patients = useMemo(() => {
    const startIndex = (+currentPage - 1) * +pageSize;
    const endIndex = startIndex + pageSize;

    return allPatients.flatMap((patient, index) =>
      index >= startIndex && index < endIndex ? [patient] : []
    );
  }, [allPatients, currentPage, pageSize]);

  const columns: ExtendedColumnDef<IPatient, string>[] = [
    {
      accessorKey: "patientName",
      header: t("dashboard.myPatients.patient"),
      cell: ({ row }) => {
        const { patientName, patientImage } = row.original;
        return (
          <div className="flex items-center gap-3">
            <Avatar className="size-10">
              <AvatarImage src={patientImage} alt={patientName} />
              <AvatarFallback>
                {patientName?.charAt(0)?.toUpperCase()}
              </AvatarFallback>
            </Avatar>
            <span className="font-medium">
              {patientName || <MinusIcon />}
            </span>
          </div>
        );
      },
      cellId: "0",
    },
    {
      accessorKey: "age",
      header: t("dashboard.myPatients.age"),
      cell: ({ row }) =>
        row.original.age ? (
          <span>{row.original.age}</span>
        ) : (
          <MinusIcon className="size-4 text-muted-foreground" />
        ),
      cellId: "1",
    },
    {
      accessorKey: "mobileNumber",
      header: t("dashboard.myPatients.phone"),
      cell: ({ row }) =>
        row.original.mobileNumber ? (
          <span className="font-mono text-sm">
            {isValidPhoneNumber(row.original.mobileNumber)
              ? formatPhoneNumberIntl(row.original.mobileNumber)
              : row.original.mobileNumber}
          </span>
        ) : (
          <MinusIcon className="size-4 text-muted-foreground" />
        ),
      cellId: "2",
    },
    {
      accessorKey: "callCount",
      header: t("dashboard.myPatients.calls"),
      cell: ({ row }) => (
        <span className="text-center">{row.original.callCount || 0}</span>
      ),
      cellId: "3",
    },
  ];

  return (
    <div>
      <div className="my-4 mx-3">
        <DynamicBreadcrumbs
          items={[
            {
              link: location.pathname,
              title: t("navigationLinks.my-patients"),
            },
          ]}
        />
      </div>

      <PageWrapper className="bg-background px-4 rounded-lg">
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h1 className="text-2xl font-semibold text-gray-600 dark:text-gray-300">
              {t("navigationLinks.my-patients")}
            </h1>
            <div className="text-sm text-muted-foreground">
              {t("dashboard.myPatients.totalPatients", { count: total })}
            </div>
          </div>

          <DataTable
            columns={columns}
            data={patients}
            isLoading={isPending}
            empty={{
              icon: (
                <Button size="icon-xl" variant="outline" className="rounded-full">
                  <Users size={20} />
                </Button>
              ),
              title: t("dashboard.myPatients.empty_title"),
              subtitle: t("dashboard.myPatients.empty_description"),
            }}
          />
        </div>

        <RatePagination total={total} />
      </PageWrapper>
    </div>
  );
}
