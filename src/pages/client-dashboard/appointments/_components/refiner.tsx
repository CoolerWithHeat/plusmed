import { zodResolver } from "@hookform/resolvers/zod";
import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { useTranslation } from "react-i18next";
import { z } from "zod";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components";
import { RefinerIcon } from "@/components/icons/actions/refiner-icon";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { DatePicker } from "@/components/ui/date-picker/date-picker";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { useQueryParamUtils } from "@/hooks/use-query-param-utils";

interface AppointmentRefinerDrawerProps {
  isLoading: boolean;
}

const appointmentSchema = z.object({
  status: z.string().optional(),
  date: z.date().optional(),
});

type IAppointmentSchema = z.infer<typeof appointmentSchema>;

export function AppointmentRefinerDrawer({
  isLoading,
}: AppointmentRefinerDrawerProps) {
  const { queryParams, addQueryParams, clearQueryParams } =
    useQueryParamUtils();
  const { t } = useTranslation();

  const [activeQuery, setActiveQuery] = useState(0);
  const [open, setOpen] = useState(false);

  const form = useForm<IAppointmentSchema>({
    resolver: zodResolver(appointmentSchema),
    defaultValues: {
      status: queryParams.status || "all",
      date: queryParams?.date ? new Date(queryParams?.date) : undefined,
    },
  });

  useEffect(() => {
    form.reset({
      status: queryParams.status || "all",
      date: queryParams?.date ? new Date(queryParams?.date) : undefined,
    });

    setActiveQuery(Object.keys(queryParams).length);
  }, [queryParams, form]);

  const APPOINTMENT_STATUSES = [
    {
      label: t("dashboard.appointments.all_statuses", "All Statuses"),
      value: "all",
    },
    {
      label: t("dashboard.appointments.scheduled", "Scheduled"),
      value: "SCHEDULED_CALL",
    },
    {
      label: t("dashboard.appointments.completed", "Completed"),
      value: "COMPLETED",
    },
    {
      label: t("dashboard.appointments.canceled", "Canceled"),
      value: "CANCELED",
    },
    { label: t("dashboard.appointments.missed", "Missed"), value: "MISSED" },
    {
      label: t("dashboard.appointments.expired", "Expired"),
      value: "EXPIRED",
    },
    {
      label: t("dashboard.appointments.rejected", "Rejected"),
      value: "REJECTED",
    },
  ];

  const watchedValues = form.watch();

  // Check if any filter has a non-default value
  const isFilterEmpty =
    (!watchedValues.status || watchedValues.status === "all") &&
    !watchedValues.date;

  function onApply(values: IAppointmentSchema): void {
    const filteredValues = Object.entries(values).reduce(
      (acc, [key, value]) => {
        // Include the value if it's not empty and not "all"
        if (value && value !== "all") {
          if (value instanceof Date) {
            acc[key] = value.toISOString();
          } else {
            acc[key] = value;
          }
        }
        return acc;
      },
      {} as Record<string, string>
    );

    addQueryParams(filteredValues);
    setOpen(false);
  }

  function onClear() {
    // Clear all filters by resetting to defaults
    const defaultValues: IAppointmentSchema = {
      status: "all",
      date: undefined,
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
          className="relative w-10 h-9 p-0 rounded-sm"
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
        </SheetHeader>
        <Form {...form}>
          <div className="grid flex-1 auto-rows-min gap-4 px-2 md:px-3 lg:px-5">
            <div className="grid gap-4">
              {/* Status Filter */}
              <FormField
                control={form.control}
                name="status"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="font-semibold font-sans">
                      {t("dashboard.appointments.status", "Status")}
                    </FormLabel>
                    <Select onValueChange={field.onChange} value={field.value}>
                      <FormControl>
                        <SelectTrigger
                          className="w-full py-2 rounded-sm"
                          id="select-status"
                        >
                          <SelectValue
                            placeholder={t(
                              "dashboard.appointments.select_status",
                              "Select status"
                            )}
                          />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        {APPOINTMENT_STATUSES.map((status) => (
                          <SelectItem key={status.value} value={status.value}>
                            {status.label}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>

            {/* Date Filter */}
            <div className="grid gap-3">
              <FormField
                control={form.control}
                name="date"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="font-semibold font-sans">
                      {t("dashboard.appointments.date", "Date")}
                    </FormLabel>
                    <DatePicker
                      variant="secondary"
                      selected={field.value}
                      onSelect={(selected) => field.onChange(selected)}
                      placeholderText={t(
                        "dashboard.appointments.select_date",
                        "Select date"
                      )}
                    />
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>

            {/* Action Buttons */}
            <div className="grid gap-2 py-3">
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
          </div>
        </Form>
      </SheetContent>
    </Sheet>
  );
}
