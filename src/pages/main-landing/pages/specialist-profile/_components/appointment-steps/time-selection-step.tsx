import { CalendarX } from "lucide-react";
import { useTranslation } from "react-i18next";

import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import { cn } from "@/lib/utils";
import type { TariffCard } from "@/services/doctors";
import { TariffPlanCarousel } from "../_shared";
import {
  CAROUSEL_ITEM_CLASSES,
  CAROUSEL_NAV_BUTTON_CLASSES,
} from "../appointment-dialog.constants";
import {
  formatDayShort,
  formatMonthShort,
  isSameDay,
} from "../appointment-dialog.utils";

interface TimeSlot {
  time: string;
  isBooked: boolean;
}

interface Language {
  value: string;
  label: string;
  countryCode: string;
}

export interface TimeSelectionStepProps {
  doctorLanguages: Language[];
  consultationPrice: string;
  hasDiscount: boolean;
  oldPrice: number;
  consultationPlans: TariffCard[];
  loadingTariffs: boolean;
  selectedPlan: string;
  setSelectedPlan: (plan: string) => void;
  availableDates: Date[];
  selectedAppointmentDate: Date | null;
  setAppointmentDialogDate: (date: Date) => void;
  backendOnSelectDate: (date: Date) => void;
  timeSlots: TimeSlot[];
  appointmentTimeSlot: string | null;
  setAppointmentDialogTimeSlot: (timeSlot: string) => void;
  localSetSelectedTimeSlot?: (timeSlot: string | null) => void;
}

export function TimeSelectionStep({
  doctorLanguages,
  consultationPrice,
  hasDiscount,
  oldPrice,
  consultationPlans,
  loadingTariffs,
  selectedPlan,
  setSelectedPlan,
  availableDates,
  selectedAppointmentDate,
  setAppointmentDialogDate,
  backendOnSelectDate,
  timeSlots,
  appointmentTimeSlot,
  setAppointmentDialogTimeSlot,
  localSetSelectedTimeSlot,
}: TimeSelectionStepProps) {
  const { t } = useTranslation();

  return (
    <>
      {/* Language and Price Section */}
      <div className="px-5 pb-4">
        <p className="text-sm text-gray-500 dark:text-gray-400 font-montserrat mb-3">
          {t("landing-parts.doctor-profile.consultation-language")}
        </p>
        <div className="flex items-center justify-between">
          <div className="flex gap-2">
            {doctorLanguages.length > 0 ? (
              doctorLanguages.map((lang) => (
                <img
                  key={lang.value}
                  src={`https://flagcdn.com/w40/${lang.countryCode.toLowerCase()}.png`}
                  alt={lang.label}
                  className="w-7 h-7 p-1 bg-[#EDEDED] dark:bg-gray-700 rounded-full object-cover"
                />
              ))
            ) : (
              <span className="text-sm text-gray-400 dark:text-gray-500">
                No languages specified
              </span>
            )}
          </div>
          <div className="flex flex-col items-end gap-1">
            {hasDiscount && (
              <p className="font-montserrat text-sm text-gray-400 dark:text-gray-500 line-through">
                {oldPrice.toLocaleString()} UZS
              </p>
            )}
            <p className="font-semibold font-montserrat text-base text-[#000D24] dark:text-gray-200">
              {consultationPrice}
            </p>
          </div>
        </div>
      </div>

      {/* Tariff Plans Carousel */}
      <div className="px-5 pb-6 overflow-hidden">
        <TariffPlanCarousel
          plans={consultationPlans}
          isLoading={loadingTariffs}
          selectedPlan={selectedPlan}
          onSelectPlan={setSelectedPlan}
        />
      </div>

      {/* Date Selection Carousel */}
      <div className="px-5 pb-4 overflow-hidden">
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
              "right-0 md:-right-2"
            )}
          />
          <CarouselContent className={CAROUSEL_ITEM_CLASSES.wrapper}>
            {availableDates.map((date) => {
              const isSelected = isSameDay(selectedAppointmentDate, date);
              return (
                <CarouselItem
                  key={date.toISOString()}
                  className={cn(
                    CAROUSEL_ITEM_CLASSES.item,
                    "basis-1/5 min-w-0"
                  )}
                >
                  <button
                    type="button"
                    onClick={() => {
                      setAppointmentDialogDate(date);
                      backendOnSelectDate(date);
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
      <div className="px-5 pb-4">
        {timeSlots.length > 0 ? (
          <div className="grid grid-cols-3 gap-2 max-h-[200px] overflow-y-auto">
            {timeSlots.map((slot) => {
              const isSelected = appointmentTimeSlot === slot.time;
              return (
                <button
                  key={slot.time}
                  type="button"
                  disabled={slot.isBooked}
                  onClick={() => {
                    setAppointmentDialogTimeSlot(slot.time);
                    localSetSelectedTimeSlot?.(slot.time);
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
          <div className="flex flex-col items-center justify-center py-8 px-4 bg-gray-50 dark:bg-gray-800/50 rounded-xl border border-dashed border-gray-300 dark:border-gray-600">
            <CalendarX className="w-10 h-10 text-gray-400 dark:text-gray-500 mb-3" />
            <p className="text-sm text-center text-gray-600 dark:text-gray-400 font-montserrat">
              {t("landing-parts.doctor-profile.no-available-times")}.
              <br />
              {t(
                "common.please-select-another-date",
                "Please select another date"
              )}
            </p>
          </div>
        )}
      </div>
    </>
  );
}
