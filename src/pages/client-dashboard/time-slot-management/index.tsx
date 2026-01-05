/** biome-ignore-all lint/suspicious/useIterableCallbackReturn: <explanation> */
import { addDays, format } from "date-fns";
import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { useLocation } from "react-router-dom";
import { toast } from "sonner";
import { Separator } from "@/components";
import PageWrapper from "@/components/common/page-wrapper";
import { DynamicBreadcrumbs } from "@/components/dynamic-breadcrumb";
import { H3 } from "@/components/typography";
import { Badge } from "@/components/ui/badge";
import { Calendar } from "@/components/ui/calendar";
import { Card } from "@/components/ui/card";
import { TIME_SLOTS } from "@/constants/time-slots";
import { useLocale } from "@/hooks/use-locale";
import { DoctorAvailabilityService } from "@/services/_authenticated/doctor/availability";
import { useAuthStore } from "@/stores/auth-store";
import { BulkActionButtons } from "./_components/bulk-actions";
import { QuickSelectButtons } from "./_components/quck-select-button";
import { ScheduleStats } from "./_components/schedule-stats";
import { TimeSlotGrid } from "./_components/time-slot-grid";

const {
  useGetDoctorAvailability,
  useAddDoctorAvailability,
  useDeleteDoctorAvailability,
} = new DoctorAvailabilityService();

export default function TimeSlotManagement() {
  const { t } = useTranslation();
  const {
    auth: { user },
  } = useAuthStore();

  const [date, setDate] = useState<Date | undefined>(new Date());
  const [selectedSlots, setSelectedSlots] = useState<string[]>([]);
  const [availableSlots, setAvailableSlots] = useState<string[]>([]);
  const [previousDaySlots, setPreviousDaySlots] = useState<string[]>([]);
  const [_showPreviousDayOption, setShowPreviousDayOption] = useState(false);

  const { currentLocale } = useLocale();

  const doctorId = String(user?.id ?? "");
  const doctorName = user?.fullName;
  const dateString = date ? format(date, "yyyy-MM-dd") : "";

  const { data: availabilityData } = useGetDoctorAvailability(
    doctorId,
    dateString
  );
  const { data: previousDayData } = useGetDoctorAvailability(
    doctorId,
    format(addDays(date as Date, -1), "yyyy-MM-dd")
  );

  const { mutateAsync: saveAvailability, isPending: isSaving } =
    useAddDoctorAvailability();
  const { mutateAsync: deleteAvailability, isPending: isDeleting } =
    useDeleteDoctorAvailability();

  useEffect(() => {
    if (availabilityData?.[0]?.availableTimeSlots) {
      setAvailableSlots(availabilityData[0].availableTimeSlots);
    } else {
      setAvailableSlots([]);
    }
    setSelectedSlots([]);
  }, [availabilityData]);

  useEffect(() => {
    if (previousDayData?.[0]?.availableTimeSlots) {
      setPreviousDaySlots(previousDayData[0].availableTimeSlots);
      setShowPreviousDayOption(true);
    } else {
      setPreviousDaySlots([]);
      setShowPreviousDayOption(false);
    }
  }, [previousDayData]);

  const handleQuickSelect = (
    type: "all" | "clear" | "morning" | "afternoon" | "evening"
  ) => {
    switch (type) {
      case "all": {
        const unselectedSlots = TIME_SLOTS.filter(
          (slot) => !availableSlots.includes(slot)
        );
        setSelectedSlots(unselectedSlots);
        break;
      }
      case "clear":
        setSelectedSlots([]);
        break;
      case "morning":
        selectTimeRange(6, 12);
        break;
      case "afternoon":
        selectTimeRange(12, 18);
        break;
      case "evening":
        selectTimeRange(18, 22);
        break;
    }
  };

  const selectTimeRange = (startHour: number, endHour: number) => {
    const rangeSlots = TIME_SLOTS.filter((slot) => {
      const hour = Number.parseInt(slot.split(":")[0]);
      return hour >= startHour && hour < endHour;
    }).filter((slot) => !availableSlots.includes(slot));

    setSelectedSlots((prev) => {
      const newSlots = new Set(prev);
      rangeSlots.forEach((slot) => newSlots.add(slot));
      return Array.from(newSlots);
    });
  };

  const handleSlotClick = (slot: string) => {
    setSelectedSlots((prev) =>
      prev.includes(slot) ? prev.filter((s) => s !== slot) : [...prev, slot]
    );
  };

  const handleCopyPreviousDay = async () => {
    if (!previousDaySlots.length) {
      toast.error(t("time-slot-management.no-previous-slots"));
      return;
    }

    const slotsNotAlreadySet = previousDaySlots.filter(
      (slot) => !availableSlots.includes(slot)
    );

    if (!slotsNotAlreadySet.length) {
      toast.info(t("time-slot-management.slots-already-exist"));
      return;
    }

    try {
      const formattedDate = format(date!, "yyyy-MM-dd");
      const availableDates = slotsNotAlreadySet.map(
        (slot) => `${formattedDate}T${slot.slice(0, 5)}:00.000`
      );

      await saveAvailability({ availableDates });

      toast.success(t("time-slot-management.copy-success"));
      setAvailableSlots((prev) => [...prev, ...slotsNotAlreadySet]);
      setSelectedSlots([]);
    } catch {
      toast.error(t("time-slot-management.copy-error"));
    }
  };

  const handleSave = async () => {
    const slotsToSave = selectedSlots.filter(
      (slot) => !availableSlots.includes(slot)
    );

    if (!slotsToSave.length) {
      toast.error(t("time-slot-management.select-at-least-one-slot"));
      return;
    }

    try {
      const formattedDate = format(date!, "yyyy-MM-dd");
      const availableDates = slotsToSave.map(
        (slot) => `${formattedDate}T${slot.slice(0, 5)}:00.000`
      );

      await saveAvailability({ availableDates });

      toast.success(
        t("time-slot-management.save-success", { count: slotsToSave.length })
      );
      setAvailableSlots((prev) => [...prev, ...slotsToSave]);
      setSelectedSlots([]);
    } catch {
      toast.error(t("time-slot-management.save-error"));
    }
  };

  const handleDelete = async () => {
    const slotsToDelete = selectedSlots.filter((slot) =>
      availableSlots.includes(slot)
    );

    if (!slotsToDelete.length) {
      toast.error(t("time-slot-management.select-disabled-slots"));
      return;
    }

    try {
      const formattedDate = format(date!, "yyyy-MM-dd");
      const availableDates = slotsToDelete.map(
        (slot) => `${formattedDate}T${slot.slice(0, 5)}:00.000`
      );

      await deleteAvailability({ availableDates });

      toast.success(
        t("time-slot-management.slots-reactivated", {
          count: slotsToDelete.length,
        })
      );
      setAvailableSlots((prev) =>
        prev.filter((slot) => !slotsToDelete.includes(slot))
      );
      setSelectedSlots([]);
    } catch {
      toast.error(t("time-slot-management.delete-error"));
    }
  };

  const location = useLocation();

  const isLoading = isSaving || isDeleting;
  const slotsToSave = selectedSlots.filter(
    (slot) => !availableSlots.includes(slot)
  );
  const slotsToDelete = selectedSlots.filter((slot) =>
    availableSlots.includes(slot)
  );

  return (
    <>
      <div className="my-4">
        <DynamicBreadcrumbs
          items={[
            {
              link: location.pathname,
              title: t("navigationLinks.time-slot-management"),
            },
          ]}
        />
      </div>

      <PageWrapper className="bg-background p-4 rounded-lg space-y-5">
        {/* Header */}

        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div className="space-y-1">
            <H3 className="font-bold text-start">
              {t("time-slot-management.title")}
            </H3>
            {doctorName && (
              <div className="flex items-center gap-2">
                <span className="text-muted-foreground">
                  {t("time-slot-management.doctor")}:
                </span>
                <Badge variant="secondary" className="text-sm">
                  {doctorName}
                </Badge>
              </div>
            )}
          </div>

          {/* Bulk Action Buttons */}
          <BulkActionButtons
            onSave={handleSave}
            onDelete={handleDelete}
            slotsToSaveCount={slotsToSave.length}
            slotsToDeleteCount={slotsToDelete.length}
            isSaving={isSaving}
            isDeleting={isDeleting}
          />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          {/* Calendar Sidebar */}
          <div className="lg:col-span-1">
            <Card className="p-4">
              <div>
                <Calendar
                  mode="single"
                  selected={date}
                  onSelect={setDate}
                  locale={currentLocale}
                  disabled={(d) =>
                    d < new Date(new Date().setHours(0, 0, 0, 0))
                  }
                  className="w-full"
                />
                {date && (
                  <div className="mt-4 p-3 bg-muted rounded-lg text-sm">
                    <p className="font-medium">
                      {format(date, "EEEE, MMMM d", { locale: currentLocale })}
                    </p>
                  </div>
                )}
              </div>
              <Separator />
              <div>
                <ScheduleStats
                  totalSlots={TIME_SLOTS.length}
                  availableCount={availableSlots.length}
                  selectedCount={selectedSlots.length}
                />
              </div>
            </Card>
          </div>

          {/* Main Content */}
          <div className="lg:col-span-3 space-y-6">
            {/* Quick Select Buttons */}
            <QuickSelectButtons
              onQuickSelect={handleQuickSelect}
              isDisabled={isLoading}
              previousDaySlotsCount={previousDaySlots.length}
            />

            {/* Time Slots Grid */}
            <TimeSlotGrid
              slots={TIME_SLOTS}
              selectedSlots={selectedSlots}
              availableSlots={availableSlots}
              onSlotClick={handleSlotClick}
              isLoading={isLoading}
            />
          </div>
        </div>
      </PageWrapper>
    </>
  );
}
