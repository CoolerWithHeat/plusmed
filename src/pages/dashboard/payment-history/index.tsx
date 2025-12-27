import { CreditCard, MinusIcon } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { useTranslation } from "react-i18next";
import { useLocation } from "react-router-dom";
import { Button } from "@/components";
import PageWrapper from "@/components/common/page-wrapper";
import { DynamicBreadcrumbs } from "@/components/dynamic-breadcrumb";
import type { ExtendedColumnDef } from "@/components/types/data-table";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { DataTable } from "@/components/ui/data-table";
import { RatePagination } from "@/components/ui/rate-pagination";
import { initialPaginationParams } from "@/constants/pagination";
import { usePagination } from "@/hooks/pagination/use-pagination";
import { useQueryParamUtils } from "@/hooks/use-query-param-utils";
import { PaymentService } from "@/services/_authenticated/payments";
import type { ITransaction } from "@/types/_authentificated/payments";
import { formatDateLocal } from "@/utils/date-format";
import { RefinerDrawer } from "./_components/refiner";
import { WithdrawalModal } from "./_components/withdrawal-modal";

const { useFetchPaymentHistory } = new PaymentService();

export default function PaymentHistoryPage() {
  const { t } = useTranslation();
  const { data, mutateAsync, isPending } = useFetchPaymentHistory();
  const { queryParams } = useQueryParamUtils();
  const location = useLocation();
  const [isWithdrawalModalOpen, setIsWithdrawalModalOpen] = useState(false);

  const { page, take } = usePagination();

  useEffect(() => {
    mutateAsync({
      page: page || initialPaginationParams.page,
      size: take || initialPaginationParams.pageSize,
      type: queryParams.type ? String(queryParams.type) : undefined,
      status: queryParams.status ? String(queryParams.status) : undefined,
      dateRange: queryParams.dateRange
        ? String(queryParams.dateRange)
        : undefined,
    });
  }, [page, take, queryParams, mutateAsync]);

  const transactions = useMemo(() => data?.data?.transactions || [], [data]);
  const balance = useMemo(() => data?.data?.balance || 0, [data]);
  const withdrawableBalance = useMemo(
    () => data?.data?.withdrawableBalance || 0,
    [data]
  );
  const total = useMemo(() => data?.data?.totalCount || 0, [data]);

  const columns: ExtendedColumnDef<ITransaction, string>[] = [
    {
      accessorKey: "patientName",
      header: t("dashboard.paymentHistory.patient"),
      cell: ({ row }) => {
        const { patientName, imageUrl } = row.original;
        return (
          <div className="flex items-center gap-3">
            <Avatar className="size-10">
              <AvatarImage src={imageUrl} alt={patientName} />
              <AvatarFallback>
                {patientName?.charAt(0)?.toUpperCase()}
              </AvatarFallback>
            </Avatar>
            <span className="font-medium">{patientName || <MinusIcon />}</span>
          </div>
        );
      },
      cellId: "0",
    },
    {
      accessorKey: "amount",
      header: t("dashboard.paymentHistory.amount"),
      cell: ({ row }) => {
        const amount = row.original.amount;
        return (
          <span className="font-semibold">
            {amount.toLocaleString()} {t("dashboard.paymentHistory.currency")}
          </span>
        );
      },
      cellId: "1",
    },
    {
      accessorKey: "event",
      header: t("dashboard.paymentHistory.event"),
      cell: ({ row }) => {
        const event = row.original.event;
        return (
          <span className="capitalize">
            {event ? (
              t(`dashboard.paymentHistory.events.${event}`)
            ) : (
              <MinusIcon />
            )}
          </span>
        );
      },
      cellId: "2",
    },
    {
      accessorKey: "paymentMode",
      header: t("dashboard.paymentHistory.paymentMode"),
      cell: ({ row }) => {
        const { cardType, cardTypeImage } = row.original;
        return cardType ? (
          <div className="flex items-center gap-2">
            {cardTypeImage && (
              <img src={cardTypeImage} alt={cardType} className="h-6 w-auto" />
            )}
            <span>{cardType}</span>
          </div>
        ) : (
          <MinusIcon />
        );
      },
      cellId: "3",
    },
    {
      accessorKey: "maskedCardNumber",
      header: t("dashboard.paymentHistory.cardNumber"),
      cell: ({ row }) =>
        row.original.maskedCardNumber ? (
          <span className="font-mono text-sm">
            {row.original.maskedCardNumber}
          </span>
        ) : (
          <MinusIcon />
        ),
      cellId: "4",
    },
    {
      accessorKey: "date",
      header: t("dashboard.paymentHistory.date"),
      cell: ({ row }) =>
        row.original.date ? formatDateLocal(row.original.date) : <MinusIcon />,
      cellId: "5",
    },
    {
      accessorKey: "status",
      header: t("dashboard.paymentHistory.status"),
      cell: ({ row }) => {
        const status = row.original.status;
        return (
          <span className="px-2 py-1 rounded-full text-xs font-medium bg-muted">
            {status ? (
              t(`dashboard.paymentHistory.statuses.${status}`)
            ) : (
              <MinusIcon />
            )}
          </span>
        );
      },
      cellId: "6",
    },
  ];

  return (
    <div>
      <div className="my-4 mx-3">
        <DynamicBreadcrumbs
          items={[
            {
              link: location.pathname,
              title: t("navigationLinks.payment-history"),
            },
          ]}
        />
      </div>

      <PageWrapper className="bg-background px-4 rounded-lg">
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h1 className="text-2xl font-semibold text-gray-600">
              {t("navigationLinks.payment-history")}
            </h1>
            <div className="flex items-center gap-3">
              <Button
                onClick={() => setIsWithdrawalModalOpen(true)}
                className="text-base"
                variant="default"
                size="xl"
              >
                {t("dashboard.paymentHistory.withdrawal.buttonText")}
              </Button>
              <RefinerDrawer isLoading={isPending} />
            </div>
          </div>

<<<<<<< HEAD
          {/* Balance Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="bg-primary rounded-lg p-6 text-white shadow-lg">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm opacity-90">
                    {t("dashboard.paymentHistory.totalBalance")}
                  </p>
                  <p className="text-3xl font-bold mt-2">
                    {balance.toLocaleString()}{" "}
                    {t("dashboard.paymentHistory.currency")}
                  </p>
                </div>
                <CreditCard size={40} className="opacity-80" />
              </div>
            </div>
            <div className="bg-secondary rounded-lg p-6 text-secondary-foreground border">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm opacity-90">
                    {t("dashboard.paymentHistory.withdrawableBalance")}
                  </p>
                  <p className="text-3xl font-bold mt-2">
                    {withdrawableBalance.toLocaleString()}{" "}
                    {t("dashboard.paymentHistory.currency")}
                  </p>
                </div>
                <CreditCard size={40} className="opacity-80" />
              </div>
            </div>
          </div>
=======
					{/* Balance Cards */}
					<div className="grid grid-cols-1 md:grid-cols-2 gap-4">
						<div className="bg-primary rounded-lg p-6 text-white shadow-lg">
							<div className="flex items-center justify-between">
								<div>
									<p className="text-sm opacity-90">
										{t("dashboard.paymentHistory.totalBalance")}
									</p>
									<p className="text-3xl font-bold mt-2">
										{balance.toLocaleString()} {t("dashboard.paymentHistory.currency")}
									</p>
								</div>
								<CreditCard size={40} className="opacity-80" />
							</div>
						</div>
						<div className="bg-secondary rounded-lg p-6 text-secondary-foreground border">
							<div className="flex items-center justify-between mb-4">
								<div>
									<p className="text-sm opacity-90">
										{t("dashboard.paymentHistory.withdrawableBalance")}
									</p>
									<p className="text-3xl font-bold mt-2">
										{withdrawableBalance.toLocaleString()}{" "}
										{t("dashboard.paymentHistory.currency")}
									</p>
								</div>
								<CreditCard size={40} className="opacity-80" />
							</div>
							<Button
								onClick={() => setIsWithdrawalModalOpen(true)}
								className="w-full text-base"
								variant="default"
								size="xl"
								disabled={!balance}
							>
								{t("dashboard.paymentHistory.withdrawal.buttonText")}
							</Button>
						</div>
					</div>
>>>>>>> origin/dev

          <DataTable
            columns={columns}
            data={transactions}
            isLoading={isPending}
            empty={{
              icon: (
                <Button
                  size="icon-xl"
                  variant="outline"
                  className="rounded-full"
                >
                  <CreditCard size={20} />
                </Button>
              ),
              title: t("dashboard.paymentHistory.empty_title"),
              subtitle: t("dashboard.paymentHistory.empty_description"),
            }}
          />
        </div>
        <RatePagination total={total} />
        <WithdrawalModal
          open={isWithdrawalModalOpen}
          onOpenChange={setIsWithdrawalModalOpen}
          withdrawableBalance={withdrawableBalance}
        />
      </PageWrapper>
    </div>
  );
}
