import { format } from "date-fns";
import { ru } from "date-fns/locale";
import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Calendar } from "@/components/ui/calendar";
import { TIME_SLOTS } from "@/constants/time-slots";
import { cn } from "@/lib/utils";
import { DoctorAvailabilityService } from "@/services/_authenticated/doctor/availability";
import { useAuthStore } from "@/stores/auth-store";

const availabilityService = new DoctorAvailabilityService();

export default function TimeSlotManagementPage() {
  const { t } = useTranslation();
  const {
    auth: { user },
  } = useAuthStore();

  const [date, setDate] = useState<Date | undefined>(new Date());
  const [selectedSlots, setSelectedSlots] = useState<string[]>([]);
  const [availableSlots, setAvailableSlots] = useState<string[]>([]);

  const doctorId = `${user?.id || ""}`;
  const doctorName = user?.fullName;
  const dateString = date ? format(date, "yyyy-MM-dd") : "";

  const { data: availabilityData } =
    availabilityService.useGetDoctorAvailability(doctorId, dateString);

  const { mutateAsync: saveAvailability, isPending: isSaving } =
    availabilityService.useAddDoctorAvailability();

  const { mutateAsync: deleteAvailability, isPending: isDeleting } =
    availabilityService.useDeleteDoctorAvailability();

  useEffect(() => {
    if (availabilityData?.[0]) {
      setAvailableSlots(availabilityData[0].availableTimeSlots);
    } else {
      setAvailableSlots([]);
    }
    setSelectedSlots([]);
  }, [availabilityData]);

  const handleSlotClick = (slot: string) => {
    setSelectedSlots((prev) =>
      prev.includes(slot)
        ? prev.filter((time) => time !== slot)
        : [...prev, slot]
    );
  };

  const getSlotStyle = (slot: string) => {
    const isSelected = selectedSlots.includes(slot);
    const isAvailable = availableSlots.includes(slot);

    if (isSelected) {
      return "!bg-primary !text-white !border-primary";
    }

    if (isAvailable) {
      return "!bg-background dark:!border-muted-foreground/50 !text-foreground !border-gray-300 hover:!bg-primary/10 hover:!border-primary";
    }

    return "bg-gray-200 dark:bg-gray-700 text-gray-400 hover:!bg-red-100 dark:hover:!bg-red-900/30 hover:!border-red-400 cursor-pointer";
  };

  const handleSave = async () => {
    if (!date) {
      toast.error(t("time-slot-management.select-date"));
      return;
    }

    const slotsToSave = selectedSlots.filter(
      (slot) => !availableSlots.includes(slot)
    );

    if (slotsToSave.length === 0) {
      toast.error(t("time-slot-management.select-at-least-one-slot"));
      return;
    }

    try {
      const formattedDate = format(date, "yyyy-MM-dd");
      const availableDates = slotsToSave.map(
        (slot) => `${formattedDate}T${slot.substring(0, 5)}:00.000`
      );

      await saveAvailability({ availableDates });
      toast.success(t("time-slot-management.save-success"));
      setAvailableSlots((prev) => [...prev, ...slotsToSave]);
      setSelectedSlots([]);
    } catch (error) {
      console.error("Save error:", error);
      toast.error(t("time-slot-management.save-error"));
    }
  };

  const handleDelete = async () => {
    if (!date) {
      toast.error(t("time-slot-management.select-date"));
      return;
    }

    const slotsToDelete = selectedSlots.filter((slot) =>
      availableSlots.includes(slot)
    );

    if (slotsToDelete.length === 0) {
      toast.error(t("time-slot-management.select-disabled-slots"));
      return;
    }

    try {
      const formattedDate = format(date, "yyyy-MM-dd");
      const availableDates = slotsToDelete.map(
        (slot) => `${formattedDate}T${slot.substring(0, 5)}:00.000`
      );

      await deleteAvailability({ availableDates });
      toast.success(t("time-slot-management.slots-reactivated"));
      setAvailableSlots((prev) =>
        prev.filter((slot) => !slotsToDelete.includes(slot))
      );
      setSelectedSlots([]);
    } catch (error) {
      console.error("Delete error:", error);
      toast.error(t("time-slot-management.delete-error"));
    }
  };

  const isLoading = isSaving || isDeleting;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="space-y-2">
        <h1 className="text-2xl font-bold font-montserrat">
          {t("time-slot-management.title")}
        </h1>
        {doctorName && (
          <p className="text-muted-foreground">
            {t("time-slot-management.doctor")}: {doctorName}
          </p>
        )}
      </div>

      {/* Content Grid */}
      <div className="grid lg:grid-cols-[400px_1fr] gap-8">
        {/* Calendar Section */}
        <div className="space-y-4">
          <div className="bg-card rounded-xl border p-6">
            <h2 className="text-lg font-semibold font-montserrat mb-4">
              {t("time-slot-management.selected-date")}
            </h2>
            <Calendar
              mode="single"
              selected={date}
              onSelect={setDate}
              locale={ru}
              className="rounded-md border w-full"
              disabled={(date) => {
                const today = new Date();
                today.setHours(0, 0, 0, 0);
                return date < today;
              }}
            />
            {date && (
              <div className="mt-4 p-3 bg-primary/10 rounded-lg">
                <p className="text-sm font-medium">
                  {format(date, "dd MMMM yyyy", { locale: ru })}
                </p>
              </div>
            )}
          </div>
        </div>

        {/* Time Slots Section */}
        <div className="space-y-6">
          <div className="bg-card rounded-xl border p-6">
            <div className="space-y-4">
              <div>
                <h2 className="text-lg font-semibold font-montserrat mb-2">
                  {t("time-slot-management.click-to-select")}
                </h2>
                <p className="text-sm text-muted-foreground">
                  {selectedSlots.length} {t("time-slot-management.selected")}
                </p>
              </div>

              {/* Legend */}
              <div className="flex flex-wrap gap-4 text-xs sm:text-sm p-3 bg-muted/50 rounded-lg">
                <div className="flex items-center gap-2">
                  <div className="w-4 h-4 rounded bg-background border border-gray-300" />
                  <span>{t("time-slot-management.available-legend")}</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-4 h-4 rounded bg-gray-200" />
                  <span>{t("time-slot-management.disabled-legend")}</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-4 h-4 rounded bg-primary" />
                  <span>{t("time-slot-management.selected-legend")}</span>
                </div>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3 max-h-[600px] overflow-y-auto pr-2">
                {TIME_SLOTS.map((slot) => (
                  <Button
                    key={slot}
                    type="button"
                    variant="outline"
                    size="sm"
                    onClick={() => handleSlotClick(slot)}
                    disabled={isLoading}
                    className={cn(
                      "h-12 font-medium text-sm sm:text-base transition-all duration-200 rounded-xl",
                      getSlotStyle(slot)
                    )}
                  >
                    {slot}
                  </Button>
                ))}
              </div>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex gap-4">
            <Button
              type="button"
              variant="outline"
              onClick={handleDelete}
              disabled={
                isDeleting ||
                selectedSlots.filter((slot) => availableSlots.includes(slot))
                  .length === 0
              }
              className="flex-1 h-12 font-montserrat font-semibold text-base"
            >
              {isDeleting
                ? t("common.loading")
                : t("time-slot-management.reactivate")}
            </Button>
            <Button
              type="button"
              onClick={handleSave}
              disabled={
                isSaving ||
                selectedSlots.filter((slot) => !availableSlots.includes(slot))
                  .length === 0
              }
              className="flex-1 h-12 !bg-primary hover:!bg-primary font-montserrat font-semibold text-base"
            >
              {isSaving ? t("common.loading") : t("time-slot-management.save")}
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
