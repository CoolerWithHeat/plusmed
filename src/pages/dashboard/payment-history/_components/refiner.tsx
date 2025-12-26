import { zodResolver } from "@hookform/resolvers/zod";
import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { useTranslation } from "react-i18next";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormMessage,
} from "@/components";
import { RefinerIcon } from "@/components/icons/actions/refiner-icon";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { useQueryParamUtils } from "@/hooks/use-query-param-utils";
import type { IPaymentHistorySchema } from "../schema";
import { paymentHistorySchema } from "../schema";

interface RefinerDrawerProps {
  isLoading: boolean;
}

export function RefinerDrawer({ isLoading }: RefinerDrawerProps) {
  const { queryParams, addQueryParams, clearQueryParams } =
    useQueryParamUtils();
  const { t } = useTranslation();

  const [activeQuery, setActiveQuery] = useState(0);

  // State to control sheet open/close
  const [open, setOpen] = useState(false);

  const form = useForm<IPaymentHistorySchema>({
    resolver: zodResolver(paymentHistorySchema),
    defaultValues: {
      type: queryParams.type || "",
      status: queryParams.status || "",
      dateRange: queryParams.dateRange || "",
    },
  });

  useEffect(() => {
    form.reset({
      type: queryParams.type || "",
      status: queryParams.status || "",
      dateRange: queryParams.dateRange || "",
    });

    const activeParams = [
      queryParams.type,
      queryParams.status,
      queryParams.dateRange,
    ];

    setActiveQuery(activeParams.filter(Boolean).length);
  }, [queryParams, form]);

  // Watch all form values to determine if filters are applied
  const watchedValues = form.watch();

  // Check if any filter has a non-default value
  const isFilterEmpty =
    !watchedValues.type && !watchedValues.status && !watchedValues.dateRange;

  function onApply(values: IPaymentHistorySchema): void {
    const params: Record<string, string> = {};

    if (values.type) params.type = values.type;
    if (values.status) params.status = values.status;
    if (values.dateRange) params.dateRange = values.dateRange;

    addQueryParams(params);
    setOpen(false); // Close the sheet after applying
  }

  function onClear() {
    const defaultValues: IPaymentHistorySchema = {
      type: "",
      status: "",
      dateRange: "",
    };

    form.reset(defaultValues);
    clearQueryParams();
    setOpen(false);
  }

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger disabled={isLoading} asChild>
        <Button
          variant="outline"
          disabled={isLoading}
          size="xl"
          className="relative w-10 p-0 rounded-sm"
        >
          <RefinerIcon />
          {activeQuery ? (
            <Badge className="absolute -top-2 -right-2 w-[17.5px] h-[17.5px] rounded-full flex items-center justify-center font-montserrat">
              {activeQuery}
            </Badge>
          ) : null}
        </Button>
      </SheetTrigger>
      <SheetContent className="sm:w-500 p-0">
        <SheetHeader className="px-4 py-4">
          <SheetTitle>{t("common.filter.filterDrawerTitle")}</SheetTitle>
          <SheetDescription className="sr-only">
            Payment history refiner drawer
          </SheetDescription>
        </SheetHeader>
        <Form {...form}>
          <div className="grid flex-1 auto-rows-min gap-4 px-5 h-full">
            <div className="grid gap-2">
              <Label htmlFor="type" className="font-semibold">
                {t("dashboard.paymentHistory.transactionType")}
              </Label>
              <FormField
                control={form.control}
                name="type"
                render={({ field }) => (
                  <FormItem>
                    <Select onValueChange={field.onChange} value={field.value}>
                      <FormControl>
                        <SelectTrigger className="w-full">
                          <SelectValue
                            placeholder={t(
                              "dashboard.paymentHistory.selectType"
                            )}
                          />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        <SelectItem value="all">
                          {t("dashboard.paymentHistory.allTypes")}
                        </SelectItem>
                        <SelectItem value="deposit">
                          {t("dashboard.paymentHistory.deposit")}
                        </SelectItem>
                        <SelectItem value="withdrawal">
                          {t("dashboard.paymentHistory.withdrawalType")}
                        </SelectItem>
                        <SelectItem value="payment">
                          {t("dashboard.paymentHistory.payment")}
                        </SelectItem>
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>

            <div className="grid gap-2">
              <Label htmlFor="status" className="font-semibold">
                {t("dashboard.paymentHistory.status")}
              </Label>
              <FormField
                control={form.control}
                name="status"
                render={({ field }) => (
                  <FormItem>
                    <Select onValueChange={field.onChange} value={field.value}>
                      <FormControl>
                        <SelectTrigger className="w-full">
                          <SelectValue
                            placeholder={t(
                              "dashboard.paymentHistory.selectStatus"
                            )}
                          />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        <SelectItem value="all">
                          {t("dashboard.paymentHistory.allStatuses")}
                        </SelectItem>
                        <SelectItem value="success">
                          {t("dashboard.paymentHistory.success")}
                        </SelectItem>
                        <SelectItem value="pending">
                          {t("dashboard.paymentHistory.pending")}
                        </SelectItem>
                        <SelectItem value="failed">
                          {t("dashboard.paymentHistory.failed")}
                        </SelectItem>
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>

            <div className="grid gap-2">
              <Label htmlFor="dateRange" className="font-semibold">
                {t("dashboard.paymentHistory.dateRange")}
              </Label>
              <FormField
                control={form.control}
                name="dateRange"
                render={({ field }) => (
                  <FormItem>
                    <Select onValueChange={field.onChange} value={field.value}>
                      <FormControl>
                        <SelectTrigger className="w-full">
                          <SelectValue
                            placeholder={t(
                              "dashboard.paymentHistory.selectDateRange"
                            )}
                          />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        <SelectItem value="all">
                          {t("dashboard.paymentHistory.allTime")}
                        </SelectItem>
                        <SelectItem value="today">
                          {t("dashboard.paymentHistory.today")}
                        </SelectItem>
                        <SelectItem value="yesterday">
                          {t("dashboard.paymentHistory.yesterday")}
                        </SelectItem>
                        <SelectItem value="last7days">
                          {t("dashboard.paymentHistory.last7days")}
                        </SelectItem>
                        <SelectItem value="last30days">
                          {t("dashboard.paymentHistory.last30days")}
                        </SelectItem>
                        <SelectItem value="last3months">
                          {t("dashboard.paymentHistory.last3months")}
                        </SelectItem>
                        <SelectItem value="last6months">
                          {t("dashboard.paymentHistory.last6months")}
                        </SelectItem>
                        <SelectItem value="lastYear">
                          {t("dashboard.paymentHistory.lastYear")}
                        </SelectItem>
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>
          </div>
          <div className="py-3 space-y-2 px-4">
            <Button
              onClick={onClear}
              variant="outline"
              size="xl"
              disabled={isFilterEmpty}
              className="w-full text-primary font-semibold !bg-[hsla(350,89%,48%,0.1)] hover:text-primary disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {t("common.filter.clearAll")}
            </Button>
            <Button
              size="xl"
              onClick={form.handleSubmit(onApply)}
              disabled={isFilterEmpty}
              className="w-full text-white bg-primary font-semibold disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {t("common.filter.apply")}
            </Button>
          </div>
        </Form>
      </SheetContent>
    </Sheet>
  );
}
