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
  const [showConfirmation, setShowConfirmation] = useState(false);

  const dateString = date ? format(date, "yyyy-MM-dd") : "";

  const { data: availabilityData } =
    availabilityService.useGetDoctorAvailability(doctorId, dateString);

  const { mutateAsync: saveAvailability, isPending: isSaving } =
    availabilityService.useAddDoctorAvailability();

  const { mutateAsync: deleteAvailability, isPending: isDeleting } =
    availabilityService.useDeleteDoctorAvailability();

  // Load previously booked slots from server and convert to slot format
  useEffect(() => {
    if (availabilityData?.data?.availableTimeSlots) {
      const slots = availabilityData.data.availableTimeSlots;

      // Convert ISO datetime strings to slot format (HH:MM - HH:MM)
      const formattedSlots = slots
        .map((datetime: string) => {
          try {
            // Extract time from ISO string (e.g., "2026-01-05T09:00:00.000" -> "09:00")
            const timeMatch = datetime.match(/T(\d{2}:\d{2})/);
            if (timeMatch) {
              const startTime = timeMatch[1];

              // Find the matching slot in TIME_SLOTS that starts with this time
              const matchingSlot = TIME_SLOTS.find((slot) =>
                slot.startsWith(startTime)
              );
              return matchingSlot || null;
            }
            return null;
          } catch (error) {
            console.error("Error parsing datetime:", datetime, error);
            return null;
          }
        })
        .filter(Boolean) as string[];

      setPreviousSlots(formattedSlots);
      setSelectedSlots([]);
    } else {
      setPreviousSlots([]);
      setSelectedSlots([]);
    }
  }, [availabilityData]);

  const handleSlotClick = (slot: string) => {
    // Prevent clicking on already booked slots
    const isPreviouslyBooked = previousSlots.includes(slot);

    setSelectedSlots((prev) => {
      const isSelected = prev.includes(slot);

      // If clicking a previously booked slot, toggle it for deletion
      if (isPreviouslyBooked) {
        if (isSelected) {
          return prev.filter((time) => time !== slot);
        }
        return [...prev, slot];
      }

      // For new slots, toggle selection
      if (isSelected) {
        return prev.filter((time) => time !== slot);
      }
      return [...prev, slot];
    });
  };

  const handleDateChange = (newDate: Date | undefined) => {
    setDate(newDate);
    setSelectedSlots([]);
  };

  const getSlotStyle = (slot: string) => {
    const isSelected = selectedSlots.includes(slot);
    const isPreviouslyBooked = previousSlots.includes(slot);

    // If selected (either for adding or deleting)
    if (isSelected) {
      // If it's a previously booked slot being selected for deletion
      if (isPreviouslyBooked) {
        return "!bg-orange-500 dark:!bg-orange-600 !text-white !border-orange-500 dark:!border-orange-600";
      }
      // New slot being selected for adding
      return "!bg-primary !text-white !border-primary";
    }

    // Previously booked but not selected (cannot be added, only deleted)
    if (isPreviouslyBooked) {
      return "!bg-red-50 dark:!bg-red-950/20 !text-red-600 dark:!text-red-400 !border-red-300 dark:!border-red-800 cursor-pointer hover:!bg-red-100 dark:hover:!bg-red-900/30";
    }

    // Available slots (can be selected for adding)
    return "!bg-background dark:!border-muted-foreground/50 !text-foreground !border-gray-300 hover:!bg-primary/10 hover:!border-primary cursor-pointer";
  };

  const handleSave = async () => {
    if (!date) {
      toast.error(t("time-slot-management.select-date"));
      return;
    }

    const newSlots = selectedSlots.filter(
      (slot) => !previousSlots.includes(slot)
    );

    if (newSlots.length === 0) {
      toast.error(t("time-slot-management.select-at-least-one-slot"));
      return;
    }

    try {
      const formattedDate = format(date, "yyyy-MM-dd");
      const availableDates = newSlots.map((slot) => {
        const time = slot.substring(0, 5);
        return `${formattedDate}T${time}:00.000`;
      });

      await saveAvailability({ availableDates });

      setPreviousSlots((prev) => [...prev, ...newSlots]);
      setSelectedSlots([]);

      // Show confirmation dialog
      setShowConfirmation(true);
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

    // Get only previously booked slots from selection
    const slotsToDelete = selectedSlots.filter((slot) =>
      previousSlots.includes(slot)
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

      setPreviousSlots((prev) =>
        prev.filter((slot) => !slotsToDelete.includes(slot))
      );
      setSelectedSlots([]);
    } catch (error) {
      console.error("Delete error:", error);
      toast.error(t("time-slot-management.delete-error"));
    }
  };

  const isSaveValid = selectedSlots.some(
    (slot) => !previousSlots.includes(slot)
  );

  const isDeleteValid =
    selectedSlots.length > 0 &&
    selectedSlots.every((slot) => previousSlots.includes(slot));

  const isLoading = isSaving || isDeleting;

  const handleConfirmationClose = () => {
    setShowConfirmation(false);
    onOpenChange(false);
  };

  return (
    <>
      <Dialog open={open} onOpenChange={onOpenChange}>
        <DialogContent className="max-w-[95vw] sm:max-w-[90vw] lg:max-w-4xl max-h-[90vh] overflow-y-auto p-4 sm:p-6">
          <DialogHeader>
            <DialogTitle className="text-lg sm:text-xl lg:text-2xl font-montserrat font-semibold">
              {t("time-slot-management.title")}
            </DialogTitle>
            {doctorName && (
              <DialogDescription className="text-sm sm:text-base">
                {t("time-slot-management.doctor")}: {doctorName}
              </DialogDescription>
            )}
          </DialogHeader>

          <div className="grid grid-cols-1 lg:grid-cols-[280px_1fr] xl:grid-cols-[300px_1fr] gap-4 sm:gap-6">
            {/* Calendar */}
            <div className="flex justify-center w-full">
              <Calendar
                mode="single"
                selected={date}
                onSelect={handleDateChange}
                locale={ru}
                className="rounded-md border w-full max-w-[300px]"
                disabled={(date) => {
                  const today = new Date();
                  today.setHours(0, 0, 0, 0);
                  return date < today;
                }}
              />
            </div>

            {/* Time Slots */}
            <div className="space-y-3 sm:space-y-4">
              <div>
                <p className="text-sm sm:text-base text-muted-foreground mb-2">
                  {t("time-slot-management.selected-date")}:{" "}
                  <span className="font-semibold text-foreground">
                    {date ? format(date, "dd-MM-yyyy", { locale: ru }) : "—"}
                  </span>
                </p>
                <div className="flex flex-col gap-1 mb-3">
                  <p className="text-xs sm:text-sm text-muted-foreground">
                    {t("time-slot-management.click-to-select")}
                  </p>
                  {previousSlots.length > 0 && (
                    <p className="text-xs text-red-600 dark:text-red-400">
                      {previousSlots.length}{" "}
                      {t("time-slot-management.already-booked")}
                    </p>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-3 md:grid-cols-4 gap-2 max-h-[400px] overflow-y-auto pr-2">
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
                        "h-9 sm:h-10 font-medium text-xs sm:text-sm transition-all duration-200 min-w-0 px-1 sm:px-3",
                        getSlotStyle(slot)
                      )}
                    >
                      {slot.split(" - ")[0]}
                    </Button>
                  );
                })}
              </div>

              <div className="flex flex-col sm:flex-row gap-2 sm:gap-3 pt-3 sm:pt-4 border-t">
                <Button
                  type="button"
                  variant="outline"
                  onClick={handleDelete}
                  disabled={isLoading || !isDeleteValid}
                  className="flex-1 h-10 sm:h-11 text-sm sm:text-base font-montserrat font-semibold"
                >
                  {isDeleting
                    ? t("common.loading")
                    : t("time-slot-management.delete")}
                </Button>
                <Button
                  type="button"
                  onClick={handleSave}
                  disabled={isLoading || !isSaveValid}
                  className="flex-1 h-10 sm:h-11 text-sm sm:text-base !bg-primary hover:!bg-primary font-montserrat font-semibold"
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

      {/* Confirmation Dialog */}
      <Dialog open={showConfirmation} onOpenChange={setShowConfirmation}>
        <DialogContent className="max-w-[90vw] sm:max-w-md p-4 sm:p-6">
          <div className="space-y-3 sm:space-y-4 py-2 sm:py-4">
            <DialogTitle className="text-lg sm:text-xl font-montserrat font-semibold text-center">
              {t("time-slot-management.confirmation.title")}
            </DialogTitle>

            <div className="space-y-3 sm:space-y-4 text-center">
              <p className="text-sm sm:text-base text-muted-foreground">
                {t("time-slot-management.confirmation.payment-info")}
              </p>

              <p className="text-sm sm:text-base text-red-600 dark:text-red-400 font-medium">
                {t("time-slot-management.confirmation.sms-notification")}
              </p>
            </div>

            <Button
              onClick={handleConfirmationClose}
              className="w-full h-11 sm:h-12 text-base sm:text-lg !bg-primary hover:!bg-primary/90 font-montserrat font-semibold"
            >
              {t("common.ok")}
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
}
