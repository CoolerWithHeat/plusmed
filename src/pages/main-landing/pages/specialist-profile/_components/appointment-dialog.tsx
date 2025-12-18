import { RefreshCw, X } from "lucide-react";
import { useCallback, useEffect, useState } from "react";
import { useTranslation } from "react-i18next";

import CardIcon from "@/components/icons/card-icon";
import { Button } from "@/components/ui/button";
import {
  Carousel,
  type CarouselApi,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Textarea } from "@/components/ui/textarea";
import { LANGUAGES } from "@/constants/locale";
import { ClientFetcherEnum } from "@/enums/client-fetcher-type";
import { cn } from "@/lib/utils";
import { consultationPlans, userCards } from "@/mock-data";
import { SpecialitiesAPI } from "@/services/specialities";
import { useDialogStore } from "../_store/dialog-store";
import { useDoctorStore } from "../_store/doctor-store";
import {
  APPOINTMENT_DURATION_OPTIONS,
  CAROUSEL_ITEM_CLASSES,
  CAROUSEL_NAV_BUTTON_CLASSES,
} from "./appointment-dialog.constants";
import type {
  AppointmentDialogProps,
  AppointmentStep,
  ButtonLabels,
} from "./appointment-dialog.types";
import {
  formatDayShort,
  formatMonthShort,
  generateAvailableDates,
  isSameDay,
} from "./appointment-dialog.utils";
import { useTimeSlotAvailability } from "./use-time-slot-availability";
import { DoctorInfoCard } from "./doctor-info-card";
import { SpecialtyCarousel } from "./specialty-carousel";

const { useGetTopSpecialities } = new SpecialitiesAPI();

export default function AppointmentDialog({
  children,
  onConfirm,
}: AppointmentDialogProps) {
  const { t } = useTranslation();

  const { selectedDoctor } = useDoctorStore();
  const {
    isAppointmentDialogOpen,
    setAppointmentDialogOpen,
    appointmentDialogDate,
    appointmentDialogTimeSlot,
  } = useDialogStore();

  const doctorName = selectedDoctor?.fullName || "Doctor";
  const doctorImage =
    selectedDoctor?.profileImageUrl || "/placeholder-doctor.png";
  const specializations = selectedDoctor?.speciality || [];
  const experience = selectedDoctor
    ? `${selectedDoctor.experience} ${t("common.yil")}`
    : "";
  const consultationPrice = selectedDoctor
    ? `1 ${t(
        "landing-parts.doctor-profile.minute"
      )} / ${selectedDoctor.fee.toLocaleString()} UZS`
    : `1 ${t("landing-parts.doctor-profile.minute")} / 0 UZS`;
  const rating = selectedDoctor?.rating || 4.5;

  // Filter languages based on doctor's consultation languages
  const doctorLanguages = LANGUAGES.filter((lang) =>
    selectedDoctor?.consultationLanguages?.some((docLang) =>
      lang.value.toLowerCase().startsWith(docLang.toLowerCase())
    )
  );

  // Use backend time slot availability hook
  const doctorId = selectedDoctor?.id?.toString() || "";
  const { onSelectDate: backendOnSelectDate, timeSlots: backendTimeSlots } =
    useTimeSlotAvailability({ doctorId });

  const [currentStep, setCurrentStep] =
    useState<AppointmentStep>("select-time");

  const [selectedPlan, setSelectedPlan] = useState(consultationPlans[0].id);
  // State is synchronized with store values when dialog is open
  const [selectedAppointmentDate, setSelectedAppointmentDate] =
    useState<Date | null>(appointmentDialogDate || null);
  const [appointmentTimeSlot, setAppointmentTimeSlot] = useState<string | null>(
    appointmentDialogTimeSlot || null
  );
  const [selectedDuration, setSelectedDuration] = useState<number>(10);

  const [selectedSpecialtyId, setSelectedSpecialtyId] = useState<number | null>(
    null
  );
  const [symptomsDescription, setSymptomsDescription] = useState("");

  const [cardsCarouselApi, setCardsCarouselApi] = useState<CarouselApi>();
  const [currentCardSlide, setCurrentCardSlide] = useState(0);

  useEffect(() => {
    if (!cardsCarouselApi) return;

    const onSelect = () => {
      setCurrentCardSlide(cardsCarouselApi.selectedScrollSnap());
    };

    cardsCarouselApi.on("select", onSelect);
    return () => {
      cardsCarouselApi.off("select", onSelect);
    };
  }, [cardsCarouselApi]);

  const { data: specialtiesData, isLoading: isLoadingSpecialties } =
    useGetTopSpecialities({
      platform: ClientFetcherEnum.web,
    });
  const specialties = specialtiesData?.data || [];

  // Use backend time slots instead of generated ones
  const timeSlots = backendTimeSlots;
  const availableDates = generateAvailableDates(selectedAppointmentDate);

  const resetState = useCallback(() => {
    setCurrentStep("select-time");
    setSelectedPlan(consultationPlans[0].id);
    setSelectedAppointmentDate(appointmentDialogDate || null);
    setAppointmentTimeSlot(appointmentDialogTimeSlot || null);
    setSelectedSpecialtyId(null);
    setSymptomsDescription("");
    setSelectedDuration(10);
    setCurrentCardSlide(0);

    // Sync backend date to fetch slots for the selected date
    if (appointmentDialogDate) {
      backendOnSelectDate(appointmentDialogDate);
    }
  }, [appointmentDialogDate, appointmentDialogTimeSlot, backendOnSelectDate]);

  const handleOpenChange = useCallback(
    (isOpen: boolean) => {
      setAppointmentDialogOpen(isOpen);
      if (isOpen) {
        resetState();
      } else {
        resetState();
      }
    },
    [setAppointmentDialogOpen, resetState]
  );

  const handleCancel = useCallback(() => {
    switch (currentStep) {
      case "select-time":
        handleOpenChange(false);
        break;
      case "select-specialty":
        setCurrentStep("select-time");
        break;
      case "confirm-booking":
        setCurrentStep("select-specialty");
        break;
    }
  }, [currentStep, handleOpenChange]);

  const handleContinue = useCallback(() => {
    switch (currentStep) {
      case "select-time":
        if (selectedAppointmentDate && appointmentTimeSlot) {
          setCurrentStep("select-specialty");
        }
        break;
      case "select-specialty":
        if (selectedSpecialtyId) {
          setCurrentStep("confirm-booking");
        }
        break;
      case "confirm-booking":
        if (
          selectedAppointmentDate &&
          appointmentTimeSlot &&
          selectedSpecialtyId
        ) {
          onConfirm?.({
            plan: selectedPlan,
            date: selectedAppointmentDate,
            timeSlot: appointmentTimeSlot,
            specialtyId: selectedSpecialtyId,
            symptoms: symptomsDescription,
          });
          handleOpenChange(false);
        }
        break;
    }
  }, [
    currentStep,
    selectedAppointmentDate,
    appointmentTimeSlot,
    selectedSpecialtyId,
    selectedPlan,
    symptomsDescription,
    onConfirm,
    handleOpenChange,
  ]);

  const isNextDisabled = (): boolean => {
    switch (currentStep) {
      case "select-time":
        return !selectedAppointmentDate || !appointmentTimeSlot;
      case "select-specialty":
        return !selectedSpecialtyId;
      case "confirm-booking":
        return false;
      default:
        return true;
    }
  };

  const getButtonLabels = (): ButtonLabels => {
    switch (currentStep) {
      case "select-time":
        return {
          cancel: t("common.cancel"),
          next: t("common.continue"),
        };
      case "select-specialty":
        return {
          cancel: t("common.back"),
          next: t("common.continue"),
        };
      case "confirm-booking":
        return {
          cancel: t("common.back"),
          next: t("common.confirm"),
        };
      default:
        return {
          cancel: t("common.cancel"),
          next: t("common.continue"),
        };
    }
  };

  const buttonLabels = getButtonLabels();

  // Render functions for each step
  const renderDoctorInfo = () => (
    <DoctorInfoCard
      doctorName={doctorName}
      doctorImage={doctorImage}
      specializations={specializations}
      experience={experience}
      rating={rating}
      t={t}
    />
  );

  const renderTimeSelectionStep = () => (
    <>
      <div className="px-5 pb-4">
        <p className="text-sm text-gray-500 font-montserrat mb-3">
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
                  className="w-7 h-7 p-1 bg-[#EDEDED] rounded-full object-cover"
                />
              ))
            ) : (
              <span className="text-sm text-gray-400">
                No languages specified
              </span>
            )}
          </div>
          <p className="font-semibold font-montserrat text-base text-[#000D24]">
            {consultationPrice}
          </p>
        </div>
      </div>

      <div className="px-5 pb-6 overflow-hidden">
        <Carousel
          className="w-full"
          opts={{ align: "start", slidesToScroll: 1 }}
        >
          <CarouselPrevious
            iconSize={24}
            variant="customizable"
            className={cn(
              CAROUSEL_NAV_BUTTON_CLASSES.base,
              "left-0 md:-left-4"
            )}
          />
          <CarouselNext
            iconSize={24}
            variant="customizable"
            className={cn(
              CAROUSEL_NAV_BUTTON_CLASSES.base,
              "right-0 md:-right-2"
            )}
          />
          <CarouselContent className={CAROUSEL_ITEM_CLASSES.wrapper}>
            {consultationPlans.map((plan) => (
              <CarouselItem
                key={plan.id}
                className={cn(CAROUSEL_ITEM_CLASSES.item, "basis-1/3 min-w-0")}
              >
                <button
                  type="button"
                  onClick={() => setSelectedPlan(plan.id)}
                  className={cn(
                    "w-full py-3 px-1 rounded-xl text-center transition-all",
                    selectedPlan === plan.id
                      ? "bg-primary text-white"
                      : "bg-[#FFE4EA] text-primary"
                  )}
                >
                  <p className="font-bold font-montserrat text-sm">
                    {plan.label}
                  </p>
                  <p className="text-xs font-montserrat opacity-80 mt-1">
                    {plan.sublabel}
                  </p>
                  <p className="font-bold font-montserrat text-[13px] mt-1">
                    {plan.price.toLocaleString()} {plan.currency}
                  </p>
                </button>
              </CarouselItem>
            ))}
          </CarouselContent>
        </Carousel>
      </div>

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
                      setSelectedAppointmentDate(date);
                      setAppointmentTimeSlot(null);
                      backendOnSelectDate(date);
                    }}
                    className={cn(
                      "w-full py-2 px-1 rounded-2xl text-center transition-all",
                      isSelected
                        ? "bg-primary text-white"
                        : "bg-gray-100 text-gray-500 hover:bg-gray-200"
                    )}
                  >
                    <p className="text-xs font-medium font-montserrat">
                      {formatMonthShort(date)}
                    </p>
                    <p className="text-xl font-bold font-montserrat">
                      {date.getDate()}
                    </p>
                    <p className="text-xs font-montserrat">
                      {formatDayShort(date)}
                    </p>
                  </button>
                </CarouselItem>
              );
            })}
          </CarouselContent>
        </Carousel>
      </div>

      <div className="px-5 pb-4">
        <div className="grid grid-cols-3 gap-2 max-h-[200px] overflow-y-auto">
          {timeSlots.map((slot) => {
            const isSelected = appointmentTimeSlot === slot.time;
            return (
              <button
                key={slot.time}
                type="button"
                disabled={slot.isBooked}
                onClick={() => setAppointmentTimeSlot(slot.time)}
                className={cn(
                  "py-3 px-2 rounded-xl text-center transition-all border-1 font-montserrat text-sm font-medium",
                  slot.isBooked
                    ? "bg-red-50 text-red-400 border-red-200 cursor-not-allowed opacity-60"
                    : isSelected
                    ? "bg-primary text-white border-primary"
                    : "bg-white text-[#000D24] border-primary hover:bg-primary/5"
                )}
              >
                {slot.time}
              </button>
            );
          })}
        </div>
      </div>
    </>
  );

  const renderSpecialtySelectionStep = () => (
    <>
      <div className="px-5 pb-4">
        <h4 className="text-base font-semibold font-montserrat text-[#000D24] mb-3">
          {t("landing-parts.doctor-profile.select-specialty")}
        </h4>
        <div className="relative">
          <SpecialtyCarousel
            specialties={specialties}
            selectedSpecialtyId={selectedSpecialtyId}
            isLoading={isLoadingSpecialties}
            onSelectSpecialty={setSelectedSpecialtyId}
          />
        </div>
      </div>

      <div className="px-5 pb-4">
        <h4 className="text-base font-semibold font-montserrat text-[#000D24] mb-3">
          {t("landing-parts.doctor-profile.symptoms-description")}
        </h4>
        <Textarea
          placeholder={t("landing-parts.doctor-profile.symptoms-placeholder")}
          value={symptomsDescription}
          onChange={(e) => setSymptomsDescription(e.target.value)}
          className="min-h-[120px] resize-none"
        />
      </div>

      <div className="px-5 pb-6">
        <div className="grid grid-cols-4 gap-2">
          {APPOINTMENT_DURATION_OPTIONS.map((duration) => (
            <button
              key={duration}
              type="button"
              onClick={() => setSelectedDuration(duration)}
              className={cn(
                "py-2 px-2 rounded-2xl text-center transition-all border-2 font-montserrat text-sm font-medium",
                selectedDuration === duration
                  ? "bg-primary text-white border-primary"
                  : "bg-white text-black border-gray-200 hover:bg-[#06D6A0]/5"
              )}
            >
              {duration} {t("landing-parts.doctor-profile.minute")}
            </button>
          ))}
        </div>
      </div>
    </>
  );

  const renderConfirmationStep = () => (
    <div className="px-5 pb-4">
      <Carousel
        setApi={setCardsCarouselApi}
        className="w-full"
        opts={{ align: "start" }}
      >
        <CarouselContent className={CAROUSEL_ITEM_CLASSES.wrapper}>
          {userCards.map((card) => (
            <CarouselItem
              key={card.id}
              className={cn(CAROUSEL_ITEM_CLASSES.item, "basis-full")}
            >
              <div className="relative rounded-2xl p-5 text-white min-h-44 overflow-hidden">
                <div className="absolute inset-0">
                  <CardIcon />
                </div>
                <div className="relative z-10">
                  <div className="flex justify-between items-start mb-5">
                    <div>
                      <p className="text-xs opacity-70">
                        {t(
                          "landing-parts.doctor-profile.call-dialog.total-balance"
                        )}
                      </p>
                      <p className="text-2xl font-bold font-montserrat mt-1">
                        {card.balance.toLocaleString()} {card.currency}
                      </p>
                    </div>
                  </div>
                  <p className="text-xs opacity-70 mb-2">{card.holderName}</p>
                  <div className="flex items-center gap-2">
                    <p className="font-mono text-base tracking-wider">
                      {card.cardNumber}
                    </p>
                    <RefreshCw className="w-4 h-4 opacity-70" />
                  </div>
                </div>
              </div>
            </CarouselItem>
          ))}
          <CarouselItem
            className={cn(CAROUSEL_ITEM_CLASSES.item, "basis-full")}
          >
            <div className="bg-gray-100 rounded-2xl p-5 min-h-44 flex items-center justify-center border-2 border-dashed border-gray-300">
              <p className="text-primary font-medium font-montserrat text-lg">
                {t("landing-parts.doctor-profile.call-dialog.add-new-card")}
              </p>
            </div>
          </CarouselItem>
        </CarouselContent>
      </Carousel>

      <div className="flex justify-center gap-2 mt-4">
        {[...Array(userCards.length + 1)].map((_, index) => (
          <button
            type="button"
            key={index}
            onClick={() => cardsCarouselApi?.scrollTo(index)}
            className={cn(
              "w-2.5 h-2.5 rounded-full transition-all",
              currentCardSlide === index ? "bg-primary w-5" : "bg-gray-300"
            )}
          />
        ))}
      </div>

      <div className="mt-6 flex flex-col gap-3">
        <Button
          type="button"
          onClick={handleContinue}
          className="w-full !bg-primary hover:!bg-[#c40f2d] rounded-xl h-12 text-white font-montserrat font-semibold text-base"
        >
          {t("landing-parts.doctor-profile.book-appointment")}
        </Button>
        <Button
          type="button"
          variant="outline"
          onClick={handleCancel}
          className="w-full !bg-white hover:!bg-gray-100 border border-primary rounded-xl h-12 text-primary font-montserrat font-semibold text-base"
        >
          {t("common.back")}
        </Button>
      </div>
    </div>
  );

  const renderStepContent = () => {
    switch (currentStep) {
      case "select-time":
        return renderTimeSelectionStep();
      case "select-specialty":
        return renderSpecialtySelectionStep();
      case "confirm-booking":
        return renderConfirmationStep();
      default:
        return null;
    }
  };

  return (
    <Dialog open={isAppointmentDialogOpen} onOpenChange={handleOpenChange}>
      <DialogTrigger asChild>{children}</DialogTrigger>
      <DialogContent
        showCloseButton={false}
        className="sm:max-w-[460px] p-0 gap-0 rounded-2xl overflow-hidden"
      >
        <div className="flex justify-end p-3 pb-0">
          <DialogClose className="rounded-full p-1 hover:bg-gray-100 transition-colors">
            <X className="w-5 h-5 text-gray-500" />
          </DialogClose>
        </div>

        <div className="overflow-y-auto">
          {renderDoctorInfo()}
          {renderStepContent()}
        </div>

        {currentStep !== "confirm-booking" && (
          <div className="p-5 pt-2 flex items-center justify-between border-t">
            <Button
              type="button"
              variant="outline"
              onClick={handleCancel}
              className="!bg-white hover:!bg-gray-100 border border-primary rounded-xl h-10 text-primary font-montserrat font-medium text-base"
            >
              {buttonLabels.cancel}
            </Button>
            <Button
              type="button"
              onClick={handleContinue}
              disabled={isNextDisabled()}
              className="!bg-primary hover:!bg-[#c40f2d] disabled:!bg-gray-300 disabled:cursor-not-allowed rounded-xl h-10 text-white font-montserrat font-medium text-base"
            >
              {buttonLabels.next}
            </Button>
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
}
