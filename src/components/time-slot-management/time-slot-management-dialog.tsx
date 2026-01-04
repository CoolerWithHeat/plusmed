import { Button } from "@/components/ui/button";
import { Calendar } from "@/components/ui/calendar";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { TIME_SLOTS } from "@/constants/time-slots";
import { cn } from "@/lib/utils";
import { DoctorAvailabilityService } from "@/services/_authenticated/doctor/availability";
import { format } from "date-fns";
import { ru } from "date-fns/locale";
import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { toast } from "sonner";

interface TimeSlotManagementDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  doctorId: string;
  doctorName?: string;
}

const availabilityService = new DoctorAvailabilityService();

export function TimeSlotManagementDialog({
  open,
  onOpenChange,
  doctorId,
  doctorName,
}: TimeSlotManagementDialogProps) {
  const { t } = useTranslation();
  const [date, setDate] = useState<Date | undefined>(new Date());
  const [selectedSlots, setSelectedSlots] = useState<string[]>([]);
  const [previousSlots, setPreviousSlots] = useState<string[]>([]);

  const dateString = date ? format(date, "yyyy-MM-dd") : "";

  // Fetch availability for selected date
  const { data: availabilityData } =
    availabilityService.useGetDoctorAvailability(doctorId, dateString);

  const { mutateAsync: saveAvailability, isPending: isSaving } =
    availabilityService.useAddDoctorAvailability();

  const { mutateAsync: deleteAvailability, isPending: isDeleting } =
    availabilityService.useDeleteDoctorAvailability();

  // Load existing slots when data changes
  useEffect(() => {
    if (availabilityData?.data?.availableTimeSlots) {
      const slots = availabilityData.data.availableTimeSlots;
      setSelectedSlots(slots);
      setPreviousSlots(slots);
    } else {
      setSelectedSlots([]);
      setPreviousSlots([]);
    }
  }, [availabilityData]);

  const handleSlotClick = (slot: string) => {
    setSelectedSlots((prev) => {
      const isSelected = prev.find((time) => time === slot);
      if (isSelected) {
        // Remove slot
        return prev.filter((time) => time !== slot);
      }
      // Add slot
      return [...prev, slot];
    });
  };

  const getSlotStyle = (slot: string) => {
    const isSelected = selectedSlots.find((time) => time === slot);

    if (isSelected) {
      return "!bg-primary !text-white !border-primary";
    }

    return "!bg-background dark:!border-muted-foreground/50 !text-foreground !border-gray-300 hover:!bg-primary/10 hover:!border-primary";
  };

  const handleSave = async () => {
    if (!date) {
      toast.error(t("time-slot-management.select-date"));
      return;
    }

    if (selectedSlots.length === 0) {
      toast.error(t("time-slot-management.select-at-least-one-slot"));
      return;
    }

    try {
      const formattedDate = format(date, "yyyy-MM-dd");
      const availableDates = selectedSlots.map((slot) => {
        const time = slot.substring(0, 5); // Get "HH:MM" from "HH:MM - HH:MM"
        return `${formattedDate}T${time}:00.000`;
      });

      await saveAvailability({ availableDates });
      toast.success(t("time-slot-management.save-success"));
      setPreviousSlots(selectedSlots);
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
      previousSlots.find((prevSlot) => prevSlot === slot)
    );

    if (slotsToDelete.length === 0) {
      toast.error(t("time-slot-management.no-slots-to-delete"));
      return;
    }

    try {
      const formattedDate = format(date, "yyyy-MM-dd");
      const availableDates = slotsToDelete.map((slot) => {
        const time = slot.substring(0, 5);
        return `${formattedDate}T${time}:00.000`;
      });

      await deleteAvailability({ availableDates });
      toast.success(t("time-slot-management.delete-success"));
      setSelectedSlots([]);
      setPreviousSlots([]);
    } catch (error) {
      console.error("Delete error:", error);
      toast.error(t("time-slot-management.delete-error"));
    }
  };

  const isLoading = isSaving || isDeleting;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="text-2xl font-montserrat font-semibold">
            {t("time-slot-management.title")}
          </DialogTitle>
          {doctorName && (
            <DialogDescription className="text-base">
              {t("time-slot-management.doctor")}: {doctorName}
            </DialogDescription>
          )}
        </DialogHeader>

        <div className="grid md:grid-cols-[300px_1fr] gap-6">
          {/* Calendar */}
          <div className="flex justify-center">
            <Calendar
              mode="single"
              selected={date}
              onSelect={setDate}
              locale={ru}
              className="rounded-md border"
              disabled={(date) => {
                const today = new Date();
                today.setHours(0, 0, 0, 0);
                return date < today;
              }}
            />
          </div>

          {/* Time Slots */}
          <div className="space-y-4">
            <div>
              <p className="text-sm text-muted-foreground mb-3">
                {t("time-slot-management.selected-date")}:{" "}
                <span className="font-semibold text-foreground">
                  {date ? format(date, "dd-MM-yyyy", { locale: ru }) : "—"}
                </span>
              </p>
              <p className="text-sm text-muted-foreground mb-4">
                {t("time-slot-management.click-to-select")}
              </p>
            </div>

            <div className="grid grid-cols-4 gap-2 max-h-[400px] overflow-y-auto pr-2">
              {TIME_SLOTS.map((slot) => {
                return (
                  <Button
                    key={slot}
                    type="button"
                    variant="outline"
                    size="sm"
                    onClick={() => handleSlotClick(slot)}
                    disabled={isLoading}
                    className={cn(
                      "h-10 font-medium text-sm transition-all duration-200",
                      getSlotStyle(slot)
                    )}
                  >
                    {slot.split(" - ")[0]}
                  </Button>
                );
              })}
            </div>

            <div className="flex gap-3 pt-4 border-t">
              <Button
                type="button"
                variant="outline"
                onClick={handleDelete}
                disabled={isLoading || selectedSlots.length === 0}
                className="flex-1 h-11 font-montserrat font-semibold"
              >
                {isDeleting
                  ? t("common.loading")
                  : t("time-slot-management.delete")}
              </Button>
              <Button
                type="button"
                onClick={handleSave}
                disabled={isLoading || selectedSlots.length === 0}
                className="flex-1 h-11 !bg-primary hover:!bg-primary/90 font-montserrat font-semibold"
              >
                {isSaving
                  ? t("common.loading")
                  : t("time-slot-management.save")}
              </Button>
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
