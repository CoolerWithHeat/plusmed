import { MessageSquareMore, MinusIcon, Star } from "lucide-react";
import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { Button } from "@/components";
import PageWrapper from "@/components/common/page-wrapper";
import { DynamicBreadcrumbs } from "@/components/dynamic-breadcrumb";
import type { ExtendedColumnDef } from "@/components/types/data-table";
import { H2 } from "@/components/typography";
import { DataTable } from "@/components/ui/data-table";
import { RatePagination } from "@/components/ui/rate-pagination";
import { initialPaginationParams } from "@/constants/pagination";
import { usePagination } from "@/hooks/pagination/use-pagination";
import { useQueryParamUtils } from "@/hooks/use-query-param-utils";
import { cn } from "@/lib/utils";
import { FeedbacksService } from "@/services/_authenticated/feedbacks";
import { useAuthStore } from "@/stores/auth-store";
import type { IFeedback } from "@/types/_authenticated/feedbacks";
import { formatDateLocal } from "@/utils/date-format";
import { RefinerDrawer } from "./_components/refiner";
import { useGetFeedbackQuestionsUsingGET } from "@/services/generated/query-hooks-plus-med";

const {  useFetchDoctorFeedbacks } =
  new FeedbacksService();

export default function Feedbacks() {
  const { t } = useTranslation();
  const [feedbacksData, setFeedbacksData] = useState<IFeedback[]>([]);
  const {
    auth: { user },
  } = useAuthStore();
  const { queryParams } = useQueryParamUtils();
  const [total, setTotal] = useState(0);

  const { page, take } = usePagination();

  // Determine if user is a patient
  const isPatient = user?.role === "patient";

  // Use appropriate API based on role
  const {
    data: patientData,
    isLoading: isPatientPending,
  } = useGetFeedbackQuestionsUsingGET({
    query: {
      enabled: isPatient,
    }
  });

  const {
    data: doctorData,
    mutateAsync: mutateDoctor,
    isPending: isDoctorPending,
  } = useFetchDoctorFeedbacks();

  const data = isPatient ? patientData : doctorData;
  const isPending = isPatient ? isPatientPending : isDoctorPending;

  useEffect(() => {
    const baseParams = {
      page: page || initialPaginationParams.page,
      size: take || initialPaginationParams.pageSize,
      isPublic: queryParams.isPublic
        ? Boolean(queryParams.isPublic)
        : undefined,
      rating: queryParams.rating ? Number(queryParams.rating) : undefined,
    };

    if (!isPatient) {
      // For doctors, include doctorId
      mutateDoctor({
        ...baseParams,
        doctorId: user?.id as number,
      });
    } 
  }, [page, take, queryParams, isPatient, user?.id]);

  useEffect(() => {
    if (data) {
      // setFeedbacksData(data.data.feedbacks);
      // setTotal(data.data.count);
      console.log(data);
      
    }
  }, [data]);

  const columns: ExtendedColumnDef<IFeedback, string>[] = [
    {
      accessorKey: "id",
      header: "ID",
      cell: ({ row }) => row.index + 1,
      cellId: "0",
    },
    {
      accessorKey: "patient_name",
      header: t("dashboard.feedbacks.patient_name"),
      cell: ({ row }) => row.original.patient_name,
      cellId: "1",
    },
    {
      accessorKey: "createdDate",
      header: t("dashboard.feedbacks.created_date"),
      cell: ({ row }) => formatDateLocal(row.original.createdDate),
      cellId: "2",
    },
    {
      accessorKey: "feedback_text",
      header: t("dashboard.feedbacks.feedback_text"),
      cell: ({ row }) =>
        row.original.feedback_text ? row.original.feedback_text : <MinusIcon />,
      cellId: "3",
    },
    {
      accessorKey: "rating",
      header: t("dashboard.feedbacks.rating"),
      cell: ({ row }) => (
        <div className="flex items-center gap-0.5">
          {Array.from({ length: 5 }).map((_, index) => (
            <Star
              key={index}
              className={cn(
                "size-5",
                index < Math.floor(row.original.rating)
                  ? "fill-danger text-danger"
                  : "fill-danger/20 text-danger/20"
              )}
            />
          ))}
        </div>
      ),
      cellId: "4",
    },
  ];

  return (
    <>
      <div className="my-4">
        <DynamicBreadcrumbs
          items={[
            {
              link: location.pathname,
              title: t("navigationLinks.feedbacks"),
            },
          ]}
        />
      </div>
      <PageWrapper className="space-y-4 bg-background p-4 rounded-lg">
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <H2 className="border-none font-montserrat lg:text-xl md:text-lg text-base py-0">
              {t("navigationLinks.feedbacks")}
            </H2>
            <RefinerDrawer isLoading={isPending} />
          </div>
          <DataTable
            columns={columns}
            data={feedbacksData}
            isLoading={isPending}
            empty={{
              icon: (
                <Button
                  size="icon-xl"
                  variant="outline"
                  className="rounded-full"
                >
                  <MessageSquareMore size={20} />
                </Button>
              ),
              title: t("dashboard.feedbacks.empty_title"),
              subtitle: t("dashboard.feedbacks.empty_description"),
            }}
          />
        </div>
        <RatePagination total={total} />
      </PageWrapper>
    </>
  );
}
