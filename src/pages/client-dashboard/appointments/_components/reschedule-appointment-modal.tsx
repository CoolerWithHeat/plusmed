import { Button } from "@/components";
import { Dialog, DialogContent } from "@/components/ui/dialog";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import { CAROUSEL_NAV_BUTTON_CLASSES } from "@/pages/main-landing/pages/specialist-profile/_components/appointment-dialog.constants";
import { useTimeSlotAvailability } from "@/pages/main-landing/pages/specialist-profile/_components/use-time-slot-availability";
import { generateAvailableDates } from "@/pages/main-landing/pages/specialist-profile/_components/appointment-dialog.utils";
import {
  formatMonthShort,
  formatDayShort,
} from "@/pages/main-landing/pages/specialist-profile/_components/appointment-dialog.utils";
import { AppointmentApi } from "@/services/appointment";
import type { IPatient } from "@/types/_authenticated/patient";
import { Star, CalendarX, X } from "lucide-react";
import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { toast } from "sonner";
import { cn } from "@/lib/utils";

interface RescheduleAppointmentModalProps {
  appointment: IPatient | null;
  open: boolean;
  onClose: () => void;
  onSuccess: () => void;
}

export default function RescheduleAppointmentModal({
  appointment,
  open,
  onClose,
  onSuccess,
}: RescheduleAppointmentModalProps) {
  const { t } = useTranslation();
  const [isRescheduling, setIsRescheduling] = useState(false);

  const { useRescheduleAppointment } = new AppointmentApi();
  const { mutateAsync: rescheduleAppointment } = useRescheduleAppointment();

  const {
    selectedDate,
    selectedTimeSlot,
    setSelectedTimeSlot,
    timeSlots,
    onSelectDate,
  } = useTimeSlotAvailability({
    doctorId: appointment?.doctorId?.toString() || "",
  });

  useEffect(() => {
    if (open) {
      setSelectedTimeSlot(null);
    }
  }, [open, setSelectedTimeSlot]);

  const handleReschedule = async () => {
    if (!appointment || !selectedDate || !selectedTimeSlot) {
      toast.error(
        t("common.please-select-time-slot", "Please select a time slot")
      );
      return;
    }

    try {
      setIsRescheduling(true);

      // Format date and time for API
      const dateStr = selectedDate.toISOString().split("T")[0];
      const timeStr = selectedTimeSlot.split(" - ")[0];
      const appointmentDateTime = `${dateStr}T${timeStr}:00.000`;

      await rescheduleAppointment({
        appointmentId: appointment.appointmentId,
        doctorId: appointment.doctorId,
        appointmentDateTime,
        reason: appointment.reason,
      });

      toast.success(
        t(
          "dashboard.appointments.reschedule-success",
          "Appointment rescheduled successfully"
        )
      );

      onSuccess();
      onClose();
    } catch (error) {
      console.error("Error rescheduling appointment:", error);
      toast.error(
        t(
          "dashboard.appointments.reschedule-error",
          "Failed to reschedule appointment"
        )
      );
    } finally {
      setIsRescheduling(false);
    }
  };

  if (!appointment) return null;

  const availableDates = generateAvailableDates(selectedDate);

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent
        className="max-w-[400px] min-h-[600px] max-h-[85vh] p-0 gap-0 flex flex-col"
        showCloseButton={false}
      >
        {/* Header with Close Button */}
        <div className="flex items-center justify-end px-4 pt-2 dark:border-gray-700 flex-shrink-0">
          <button
            onClick={onClose}
            className="rounded-full p-2 hover:bg-gray-100 dark:hover:bg-gray-800 transition-all duration-200 group"
            aria-label="Close"
          >
            <X className="w-5 h-5 text-gray-500 dark:text-gray-400 group-hover:text-gray-700 dark:group-hover:text-gray-200 transition-colors" />
          </button>
        </div>

        <div className="overflow-y-auto flex-1">
          {/* Doctor Info Card */}
          <div className="px-6 py-5 border-b dark:border-gray-700">
            <div className="flex items-start gap-4 relative">
              <img
                src={appointment.doctorImage || "/placeholder-doctor.png"}
                alt={appointment.doctorName}
                className="w-20 h-30 rounded-2xl object-cover border-2 border-gray-200 dark:border-gray-600"
              />
              <div className="flex-1">
                <div className="flex items-start justify-between gap-2 mb-2">
                  <h3 className="text-base font-bold font-montserrat">
                    {appointment.doctorName}
                  </h3>
                  <div className="flex items-center gap-1 flex-shrink-0">
                    <Star className="w-4 h-4 text-primary fill-primary" />
                    <span className="text-sm font-semibold">
                      {appointment.rating
                        ? appointment.rating.toFixed(1)
                        : "0.0"}
                    </span>
                  </div>
                </div>
                {appointment.speciality &&
                  appointment.speciality.length > 0 && (
                    <div className="flex items-center gap-1 flex-wrap">
                      <span className="text-md text-muted-foreground font-medium">
                        {t("landing-parts.doctor-profile.specialization")}
                      </span>
                      <span className="text-sm text-foreground">
                        {appointment.speciality.join(", ")}
                      </span>
                    </div>
                  )}
              </div>
            </div>
          </div>

          {/* Date Selection Carousel */}
          <div className="px-6 pb-4 pt-5 overflow-hidden">
            <Carousel
              className="w-full"
              opts={{ align: "start", slidesToScroll: 1 }}
            >
              <CarouselPrevious
                iconSize={20}
                variant="customizable"
                className={cn(
                  CAROUSEL_NAV_BUTTON_CLASSES.small,
                  "left-0 md:-left-4"
                )}
              />
              <CarouselNext
                iconSize={20}
                variant="customizable"
                className={cn(
                  CAROUSEL_NAV_BUTTON_CLASSES.small,
                  "right-0 md:-right-4"
                )}
              />
              <CarouselContent className="-ml-2">
                {availableDates.map((date, index) => {
                  const isSelected =
                    selectedDate &&
                    date.toDateString() === selectedDate.toDateString();
                  return (
                    <CarouselItem key={index} className="basis-1/5 pl-2">
                      <button
                        type="button"
                        onClick={() => {
                          onSelectDate(date);
                          setSelectedTimeSlot(null);
                        }}
                        className={cn(
                          "w-full py-2 px-1 rounded-2xl text-center transition-all",
                          isSelected
                            ? "bg-primary text-white"
                            : "bg-gray-100 dark:bg-gray-700 text-gray-500 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600"
                        )}
                      >
                        <p className="text-xs font-medium font-montserrat">
                          {formatMonthShort(date, t)}
                        </p>
                        <p className="text-xl font-bold font-montserrat">
                          {date.getDate()}
                        </p>
                        <p className="text-xs font-montserrat">
                          {formatDayShort(date, t)}
                        </p>
                      </button>
                    </CarouselItem>
                  );
                })}
              </CarouselContent>
            </Carousel>
          </div>

          {/* Time Slots Grid */}
          <div className="px-6 pb-6">
            {timeSlots.length > 0 ? (
              <div className="grid grid-cols-3 gap-2 max-h-[240px] overflow-y-auto">
                {timeSlots.map((slot) => {
                  const isSelected = selectedTimeSlot === slot.time;
                  return (
                    <button
                      key={slot.time}
                      type="button"
                      disabled={slot.isBooked}
                      onClick={() => {
                        setSelectedTimeSlot(slot.time);
                      }}
                      className={cn(
                        "py-3 px-2 rounded-xl text-center transition-all border-1 font-montserrat text-sm font-medium",
                        slot.isBooked
                          ? "bg-red-50 dark:bg-red-950/30 text-red-400 dark:text-red-400 border-red-200 dark:border-red-800 cursor-not-allowed opacity-60"
                          : isSelected
                          ? "bg-primary text-white border-primary"
                          : "bg-background text-[#000D24] dark:text-gray-200 border-primary dark:border-gray-600 hover:bg-primary/5 dark:hover:bg-primary/10"
                      )}
                    >
                      {slot.time}
                    </button>
                  );
                })}
              </div>
            ) : (
              <div className="flex flex-col items-center justify-center py-16 px-6 bg-gray-50 dark:bg-gray-800/50 rounded-2xl border-2 border-dashed border-gray-300 dark:border-gray-600 min-h-[280px]">
                <div className="bg-white dark:bg-gray-700/50 rounded-full p-5 mb-5 shadow-sm">
                  <CalendarX className="w-16 h-16 text-gray-400 dark:text-gray-500" />
                </div>
                <p className="text-lg font-semibold text-gray-800 dark:text-gray-200 text-center mb-2 font-montserrat">
                  {t(
                    "landing-parts.doctor-profile.no-available-times-title",
                    "Bu sana uchun mavjud vaqt yo'q."
                  )}
                </p>
                <p className="text-sm text-muted-foreground text-center max-w-[280px] leading-relaxed">
                  {t(
                    "landing-parts.doctor-profile.no-available-times-description",
                    "Iltimos, boshqa sanani tanlang"
                  )}
                </p>
              </div>
            )}
          </div>
        </div>

        {/* Footer Actions */}
        <div className="px-6 py-4 flex items-center justify-between border-t dark:border-gray-700 flex-shrink-0 bg-white dark:bg-gray-900">
          <Button
            type="button"
            variant="outline"
            onClick={onClose}
            disabled={isRescheduling}
            className="!bg-background hover:!bg-gray-100 dark:hover:!bg-gray-800 border border-red-500 dark:border-red-500 rounded-xl h-12 px-6 text-red-500 dark:text-red-400 font-montserrat font-medium text-base transition-all"
          >
            {t("common.cancel", "Отменить")}
          </Button>
          <Button
            type="button"
            onClick={handleReschedule}
            disabled={!selectedTimeSlot || isRescheduling}
            className="!bg-primary hover:!bg-primary disabled:!bg-gray-300 dark:disabled:!bg-gray-700 rounded-xl h-12 px-8 font-montserrat font-medium text-base min-w-[140px] transition-all"
          >
            {isRescheduling
              ? t("common.loading", "Loading...")
              : t("common.continue", "Продолжить")}
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
