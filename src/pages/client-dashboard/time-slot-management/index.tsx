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

  const doctorId = String(user?.id ?? "");
  const doctorName = user?.fullName;
  const dateString = date ? format(date, "yyyy-MM-dd") : "";

  const { data: availabilityData } =
    availabilityService.useGetDoctorAvailability(doctorId, dateString);

  const { mutateAsync: saveAvailability, isPending: isSaving } =
    availabilityService.useAddDoctorAvailability();

  const { mutateAsync: deleteAvailability, isPending: isDeleting } =
    availabilityService.useDeleteDoctorAvailability();

  /* ---------------- SYNC API DATA ---------------- */
  useEffect(() => {
    if (availabilityData?.[0]?.availableTimeSlots) {
      setAvailableSlots(availabilityData[0].availableTimeSlots);
    } else {
      setAvailableSlots([]);
    }
    setSelectedSlots([]);
  }, [availabilityData]);

  /* ---------------- SLOT CLICK ---------------- */
  const handleSlotClick = (slot: string) => {
    setSelectedSlots((prev) =>
      prev.includes(slot) ? prev.filter((s) => s !== slot) : [...prev, slot]
    );
  };

  /* ---------------- SLOT STYLES ---------------- */
  const getSlotStyle = (slot: string) => {
    const isSelected = selectedSlots.includes(slot);
    const isAvailable = availableSlots.includes(slot);

    if (isSelected) {
      return "!bg-primary !text-white !border-primary";
    }

    if (isAvailable) {
      return `
        bg-gray-200
        dark:bg-gray-700
        text-gray-500
        border-gray-300
        hover:!bg-red-100
        hover:!border-red-400
      `;
    }

    return `
      bg-background
      text-foreground
      border-gray-300
      hover:!bg-primary/10
      hover:!border-primary
    `;
  };

  /* ---------------- SAVE NEW SLOTS ---------------- */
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

      toast.success(t("time-slot-management.save-success"));
      setAvailableSlots((prev) => [...prev, ...slotsToSave]);
      setSelectedSlots([]);
    } catch {
      toast.error(t("time-slot-management.save-error"));
    }
  };

  /* ---------------- DELETE AVAILABLE SLOTS ---------------- */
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

      toast.success(t("time-slot-management.slots-reactivated"));
      setAvailableSlots((prev) =>
        prev.filter((slot) => !slotsToDelete.includes(slot))
      );
      setSelectedSlots([]);
    } catch {
      toast.error(t("time-slot-management.delete-error"));
    }
  };

  const isLoading = isSaving || isDeleting;

  /* ---------------- UI ---------------- */
  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold">
          {t("time-slot-management.title")}
        </h1>
        {doctorName && (
          <p className="text-muted-foreground">
            {t("time-slot-management.doctor")}: {doctorName}
          </p>
        )}
      </div>

      <div className="flex gap-8">
        {/* Calendar */}
        <div className="w-1/4">
          <div className="border rounded-xl p-6">
            <Calendar
              mode="single"
              selected={date}
              onSelect={setDate}
              locale={ru}
              disabled={(d) => d < new Date(new Date().setHours(0, 0, 0, 0))}
            />
          </div>
        </div>

        {/* Slots */}
        <div className="flex-1 space-y-6">
          <div className="border rounded-xl p-6 space-y-4">
            <p className="text-sm text-muted-foreground">
              {selectedSlots.length} selected
            </p>

            <div
              className="
                grid
                grid-cols-2
                sm:grid-cols-4
                md:grid-cols-5
                lg:grid-cols-6
                xl:grid-cols-7
                gap-3
                max-h-[60vh]
                overflow-y-auto
                pr-2
              "
            >
              {TIME_SLOTS.map((slot) => (
                <Button
                  key={slot}
                  type="button"
                  variant="outline"
                  size="sm"
                  disabled={isLoading}
                  onClick={() => handleSlotClick(slot)}
                  className={cn(
                    "h-12 rounded-xl transition-all active:scale-95",
                    getSlotStyle(slot)
                  )}
                >
                  {slot}
                </Button>
              ))}
            </div>
          </div>

          {/* Actions */}
          <div className="flex gap-4">
            <Button
              variant="outline"
              className="flex-1 h-12"
              disabled={
                isDeleting ||
                selectedSlots.filter((s) => availableSlots.includes(s))
                  .length === 0
              }
              onClick={handleDelete}
            >
              Delete
            </Button>

            <Button
              className="flex-1 h-12"
              disabled={
                isSaving ||
                selectedSlots.filter((s) => !availableSlots.includes(s))
                  .length === 0
              }
              onClick={handleSave}
            >
              {isSaving ? t("common.loading") : t("common.save")}
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
