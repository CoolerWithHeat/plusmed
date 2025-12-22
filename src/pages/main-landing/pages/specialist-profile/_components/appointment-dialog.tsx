import { RefreshCw, X } from "lucide-react";
import { useCallback, useEffect, useMemo, useState } from "react";
import { useTranslation } from "react-i18next";
import { useNavigate } from "react-router-dom";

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
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { LANGUAGES } from "@/constants/locale";
import { ClientFetcherEnum } from "@/enums/client-fetcher-type";
import { cn } from "@/lib/utils";
import { userCards } from "@/mock-data";
import { DoctorsAPI, type TariffCard } from "@/services/docstors";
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
import { DoctorInfoCard } from "./doctor-info-card";
import { SpecialtyCarousel } from "./specialty-carousel";
import { useTimeSlotAvailability } from "./use-time-slot-availability";

const { useGetTopSpecialities } = new SpecialitiesAPI();

export default function AppointmentDialog({
  children,
  onConfirm,
  localSetSelectedTimeSlot,
}: AppointmentDialogProps) {
  const { t } = useTranslation();
  const navigate = useNavigate();

  const { selectedDoctor } = useDoctorStore();
  const {
    isAppointmentDialogOpen,
    setAppointmentDialogOpen,
    appointmentDialogDate,
    appointmentDialogTimeSlot,
    setAppointmentDialogDate,
    setAppointmentDialogTimeSlot,
  } = useDialogStore();

  const doctorName = selectedDoctor?.fullName || "Doctor";
  const doctorImage =
    selectedDoctor?.profileImageUrl || "/placeholder-doctor.png";
  const specializations = selectedDoctor?.speciality || [];
  const experience = selectedDoctor
    ? `${selectedDoctor.experience} ${t("common.year")}`
    : "";
  const consultationPrice = selectedDoctor
    ? `1 ${t(
        "landing-parts.doctor-profile.minute"
      )} / ${selectedDoctor.fee.toLocaleString()} UZS`
    : `1 ${t("landing-parts.doctor-profile.minute")} / 0 UZS`;
  const hasDiscount = selectedDoctor?.oldFee && selectedDoctor.oldFee > selectedDoctor.fee;
  const oldPrice = selectedDoctor?.oldFee || 0;
  const rating = selectedDoctor?.rating || 4.5;


  const doctorLanguages = LANGUAGES.filter((lang) =>
    selectedDoctor?.consultationLanguages?.some((docLang) =>
      lang.value.toLowerCase().startsWith(docLang.toLowerCase())
    )
  );

 
  const doctorId = selectedDoctor?.id?.toString() || "";
  const { onSelectDate: backendOnSelectDate, timeSlots: backendTimeSlots } =
    useTimeSlotAvailability({ doctorId });

  const doctorsAPI = new DoctorsAPI();
  const { data: tariffData, isLoading: loadingTariffs } = doctorsAPI.useFetchTariffCards(
    selectedDoctor?.id || ""
  );

  const consultationPlans: TariffCard[] = useMemo(() => {
    if (!tariffData?.data) return [];
    return Array.isArray(tariffData.data) ? tariffData.data : [];
  }, [tariffData?.data]);

  const [currentStep, setCurrentStep] =
    useState<AppointmentStep>("select-time");

  const [selectedPlan, setSelectedPlan] = useState<string>("");
  const selectedAppointmentDate = appointmentDialogDate;
  const appointmentTimeSlot = appointmentDialogTimeSlot;
  const [selectedDuration, setSelectedDuration] = useState<number>(10);

  const [selectedSpecialtyId, setSelectedSpecialtyId] = useState<number | null>(
    null
  );
  const [symptomsDescription, setSymptomsDescription] = useState("");

  const [cardsCarouselApi, setCardsCarouselApi] = useState<CarouselApi>();
  const [currentCardSlide, setCurrentCardSlide] = useState(0);
  const [isTopUpDialogOpen, setIsTopUpDialogOpen] = useState(false);
  const [topUpAmount, setTopUpAmount] = useState("");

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

  // Sync store date with hook's internal date to fetch correct time slots
  useEffect(() => {
    if (appointmentDialogDate) {
      backendOnSelectDate(appointmentDialogDate);
    }
  }, [appointmentDialogDate, backendOnSelectDate]);


  const timeSlots = backendTimeSlots;
  const availableDates = generateAvailableDates(selectedAppointmentDate);

  const resetState = useCallback(() => {
    setCurrentStep("select-time");
    if (consultationPlans.length > 0) {
      setSelectedPlan(String(consultationPlans[0].id));
    }
    setSelectedSpecialtyId(null);
    setSymptomsDescription("");
    setSelectedDuration(10);
    setCurrentCardSlide(0);

  
    if (appointmentDialogDate) {
      backendOnSelectDate(appointmentDialogDate);
    }
  }, [appointmentDialogDate, backendOnSelectDate, consultationPlans]);

  const handleOpenChange = useCallback(
    (isOpen: boolean) => {
      setAppointmentDialogOpen(isOpen);
      if (isOpen) {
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
          <div className="flex flex-col items-end gap-1">
            {hasDiscount && (
              <p className="font-montserrat text-sm text-gray-400 line-through">
                {oldPrice.toLocaleString()} UZS
              </p>
            )}
            <p className="font-semibold font-montserrat text-base text-[#000D24]">
              {consultationPrice}
            </p>
          </div>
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
            {loadingTariffs ? (
              [1, 2, 3].map((index) => (
                  <CarouselItem key={index} className={cn(CAROUSEL_ITEM_CLASSES.item, "basis-1/3 min-w-0")}>
                    <div className="w-full py-2 px-2 rounded-2xl bg-[#FFE4EA] animate-pulse min-h-14 flex flex-col items-center justify-center gap-2">
                      <div className="h-4 w-16 bg-gray-300 rounded"></div>
                      <div className="h-3 w-12 bg-gray-300 rounded"></div>
                      <div className="h-4 w-20 bg-gray-300 rounded"></div>
                    </div>
                  </CarouselItem>
                ))
            ) : consultationPlans.length === 0 ? (
              <div className="text-center py-6 text-gray-500">No tariff plans available</div>
            ) : (
              consultationPlans.map((plan) => (
                <CarouselItem
                  key={plan.id}
                  className={cn(CAROUSEL_ITEM_CLASSES.item, "basis-1/3 min-w-0")}
                >
                  <button
                    type="button"
                    onClick={() => setSelectedPlan(String(plan.id))}
                    className={cn(
                      "w-full py-2 px-2 rounded-2xl text-center transition-all flex flex-col items-center justify-center min-h-14",
                      selectedPlan === String(plan.id)
                        ? "bg-primary text-white"
                        : "bg-[#FFE4EA] text-primary"
                    )}
                  >
                    <p className="font-bold font-montserrat text-sm mb-2">
                      {plan.name}
                    </p>
                    <p className="text-sm font-montserrat font-medium mb-3">
                      {plan.timeName}
                    </p>
                    <p className="font-bold font-montserrat text-sm">
                      {plan.price.toLocaleString()} so'm
                    </p>
                  </button>
                </CarouselItem>
              ))
            )}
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
                      setAppointmentDialogDate(date);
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

      <div className="px-5 pb-4">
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

  const renderConfirmationStep = () => {
    
    const selectedTariff = consultationPlans.find((plan) => String(plan.id) === selectedPlan);
    
    
    const consultationDuration = selectedTariff?.duration || selectedDuration;
    const totalCost = (selectedTariff?.price && selectedTariff.price > 0) 
      ? selectedTariff.price 
      : (selectedDoctor?.fee || 0) * consultationDuration;

    return (
      <div className="px-5 pb-4">
        <div className="mb-6 p-4 bg-primary rounded-xl border border-blue-primary">
          <p className="text-sm text-white font-montserrat leading-relaxed">
            {t("landing-parts.doctor-profile.consultation-cost-message", {
              duration: consultationDuration,
              amount: totalCost.toLocaleString(),
            })}
          </p>
        </div>

        <h4 className="text-base font-semibold font-montserrat text-[#000D24] mb-4">
          {t("landing-parts.doctor-profile.select-card")}
        </h4>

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
                      {card.balance < totalCost && (
                        <p className="text-xs text-yellow-300 mt-1">
                           {t("landing-parts.doctor-profile.insufficient-balance")}
                        </p>
                      )}
                    </div>
                    <Button
                      type="button"
                      onClick={() => setIsTopUpDialogOpen(true)}
                      className="!bg-white hover:!bg-white/80 text-gray-900 rounded-lg px-4 py-2 text-sm font-semibold font-montserrat"
                    >
                      {t("landing-parts.doctor-profile.top-up")}
                    </Button>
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
            <button
              type="button"
              onClick={() => navigate("/dashboard/credit-cards")}
              className="w-full bg-gray-100 rounded-2xl p-5 min-h-44 flex items-center justify-center border-2 border-dashed border-gray-300 hover:bg-gray-200 hover:border-primary transition-all cursor-pointer"
            >
              <p className="text-primary font-medium font-montserrat text-lg">
                {t("landing-parts.doctor-profile.call-dialog.add-new-card")}
              </p>
            </button>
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

      {/* Top-up Payment Dialog */}
      <Dialog open={isTopUpDialogOpen} onOpenChange={setIsTopUpDialogOpen}>
        <DialogContent className="sm:max-w-md">
          <div className="flex justify-between items-center mb-4">
            <h3 className="text-lg font-bold font-montserrat">
              {t("landing-parts.doctor-profile.top-up-card")}
            </h3>
          </div>

          <div className="mb-4">
            <p className="text-sm font-semibold mb-3">
              {t("landing-parts.doctor-profile.select-payment-method")}
            </p>
            <div className="grid grid-cols-4 gap-3">
              <Button variant="outline" className="p-3 bg-gray-50 hover:bg-gray-100 h-auto">
                <img src="/icons/payment-icon/payme.svg" alt="Payme" className="w-full" />
              </Button>
              <Button variant="outline" className="p-3 bg-gray-50 hover:bg-gray-100 h-auto">
                <img src="/icons/payment-icon/click.svg" alt="Click" className="w-full" />
              </Button>
              <Button variant="outline" className="p-3 bg-gray-50 hover:bg-gray-100 h-auto">
                <img src="/icons/payment-icon/uzum.svg" alt="Ubank" className="w-full" />
              </Button>
              <Button variant="outline" className="p-3 bg-gray-50 hover:bg-gray-100 h-auto">
                <div className="flex gap-1 items-center justify-center">
                  <img src="/icons/payment-icon/visa.svg" alt="Visa" className="w-1/2" />
                  <img src="/icons/payment-icon/master-card.svg" alt="Mastercard" className="w-1/2" />
                </div>
              </Button>
              <Button variant="outline" className="p-3 bg-gray-50 hover:bg-gray-100 h-auto">
                <img src="/icons/payment-icon/uzum.svg" alt="Zoodpay" className="w-full" />
              </Button>
              <Button variant="outline" className="p-3 bg-gray-50 hover:bg-gray-100 h-auto">
                <div className="text-center">
                  <div className="text-2xl">%</div>
                  <div className="text-xs">Coupon</div>
                </div>
              </Button>
              <Button variant="outline" className="p-3 bg-gray-50 hover:bg-gray-100 h-auto">
                <div className="text-center">
                  <div className="text-2xl">$</div>
                  <div className="text-xs">Cash</div>
                </div>
              </Button>
            </div>
          </div>

          {/* Amount Input */}
          <div className="mb-4">
            <label className="text-sm font-semibold mb-2 block">
              {t("landing-parts.doctor-profile.enter-amount")}
            </label>
            <Input
              type="text"
              value={topUpAmount}
              onChange={(e) => setTopUpAmount(e.target.value)}
              placeholder="0 UZS"
              className="w-full h-12"
            />
            <div className="grid grid-cols-4 gap-2 mt-3">
              {[50000, 70000, 100000, 130000, 150000, 170000, 200000].map((amount) => (
                <Button
                  key={amount}
                  type="button"
                  variant="ghost"
                  onClick={() => setTopUpAmount(amount.toString())}
                  className="py-2 text-sm text-gray-600 hover:text-primary h-auto"
                >
                  {amount.toLocaleString()}
                </Button>
              ))}
            </div>
          </div>

          <Button
            type="button"
            onClick={() => {
              setIsTopUpDialogOpen(false);
              setTopUpAmount("");
            }}
            className="w-full !bg-gray-400 hover:!bg-gray-500 text-white rounded-lg h-12 font-semibold"
          >
            {t("landing-parts.doctor-profile.top-up")}
          </Button>
        </DialogContent>
      </Dialog>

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
  };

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
