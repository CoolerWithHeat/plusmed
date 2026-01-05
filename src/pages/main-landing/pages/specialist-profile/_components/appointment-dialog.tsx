import { X } from "lucide-react";
import { useCallback, useEffect, useMemo, useState } from "react";
import { useTranslation } from "react-i18next";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import type { CarouselApi } from "@/components/ui/carousel";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogTrigger,
} from "@/components/ui/dialog";
import { LANGUAGES } from "@/constants/locale";
import { ClientFetcherEnum } from "@/enums/client-fetcher-type";
import { CreditCardsAPI } from "@/services/credit-cards";
import { DoctorsAPI, type TariffCard } from "@/services/doctors";
import { SpecialitiesAPI } from "@/services/specialities";
import { AppointmentBookingService } from "@/services/_authenticated/appointments/booking";
import { useDialogStore } from "../_store/dialog-store";
import { useDoctorStore } from "../_store/doctor-store";
import type {
  AppointmentDialogProps,
  AppointmentStep,
  ButtonLabels,
} from "./appointment-dialog.types";
import { generateAvailableDates } from "./appointment-dialog.utils";
import {
  ConfirmationStep,
  SpecialtySelectionStep,
  TimeSelectionStep,
} from "./appointment-steps";
import { DoctorInfoCard } from "./doctor-info-card";
import { useTimeSlotAvailability } from "./use-time-slot-availability";

const { useGetTopSpecialities } = new SpecialitiesAPI();
const { useGetCardsList } = new CreditCardsAPI();
const { useBookAppointment } = new AppointmentBookingService();

export default function AppointmentDialog({
  children,
  onConfirm,
  localSetSelectedTimeSlot,
  backgroundOnSelectDate,
}: AppointmentDialogProps) {
  const { t } = useTranslation();

  const { selectedDoctor } = useDoctorStore();
  const {
    isAppointmentDialogOpen,
    setAppointmentDialogOpen,
    appointmentDialogDate,
    appointmentDialogTimeSlot,
    setAppointmentDialogDate,
    setAppointmentDialogTimeSlot,
  } = useDialogStore();

  // Get cards list
  const { data: cardsResponse } = useGetCardsList();
  const cards = cardsResponse?.data || [];

  // Booking mutation
  const { mutateAsync: bookAppointment, isPending: isBooking } =
    useBookAppointment();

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
  const hasDiscount =
    selectedDoctor?.oldFee && selectedDoctor.oldFee > selectedDoctor.fee;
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
  const { data: tariffData, isLoading: loadingTariffs } =
    doctorsAPI.useFetchTariffCards(selectedDoctor?.id || "");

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

  useEffect(() => {
    if (appointmentDialogDate) {
      backendOnSelectDate(appointmentDialogDate);
    }
  }, [appointmentDialogDate, backendOnSelectDate]);

  const timeSlots = backendTimeSlots;
  const availableDates = generateAvailableDates(selectedAppointmentDate);

  // Wrapper function to sync both dialog and background calendar
  const handleDateChange = useCallback(
    (date: Date) => {
      backendOnSelectDate(date);
      if (backgroundOnSelectDate) {
        backgroundOnSelectDate(date);
      }
    },
    [backendOnSelectDate, backgroundOnSelectDate]
  );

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

  const handleContinue = useCallback(async () => {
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
          // Get selected card
          const selectedCard = cards[currentCardSlide];

          if (!selectedCard) {
            toast.error(t("landing-parts.doctor-profile.no-card-selected"));
            return;
          }

          // Get selected tariff
          const selectedTariff = consultationPlans.find(
            (plan) => String(plan.id) === selectedPlan
          );

          if (!selectedTariff) {
            toast.error(t("landing-parts.doctor-profile.no-tariff-selected"));
            return;
          }

          // Calculate appointment full fee
          const appointmentFullFee =
            selectedTariff.price ||
            (selectedDoctor?.fee || 0) * selectedTariff.duration;

          // Check if card has enough balance
          if (
            selectedCard.balance &&
            selectedCard.balance < appointmentFullFee
          ) {
            toast.error(t("landing-parts.doctor-profile.insufficient-balance"));
            return;
          }

          // Format appointment date and time
          const formattedDateTime = `${
            selectedAppointmentDate.toISOString().split("T")[0]
          }T${appointmentTimeSlot.split(" - ")[0]}:00.000`;

          try {
            const response = await bookAppointment({
              doctorId: selectedDoctor?.id || 0,
              appointmentDateTime: formattedDateTime,
              reason: symptomsDescription,
              cardId: selectedCard.id || "",
              tariffId: selectedTariff.id,
              appointmentMinute: selectedTariff.duration,
            });

            // Display the message from the response if available
            const successMessage =
              response?.message ||
              t("landing-parts.doctor-profile.booking-success");
            toast.success(successMessage);

            onConfirm?.({
              plan: selectedPlan,
              date: selectedAppointmentDate,
              timeSlot: appointmentTimeSlot,
              specialtyId: selectedSpecialtyId,
              symptoms: symptomsDescription,
            });
            handleOpenChange(false);
          } catch (error: any) {
            // Display the error message from the response if available
            const errorMessage =
              error?.response?.data?.message ||
              error?.message ||
              t("landing-parts.doctor-profile.booking-error");
            toast.error(errorMessage);
            console.error("Booking error:", error);
          }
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
    cards,
    currentCardSlide,
    consultationPlans,
    selectedDoctor,
    bookAppointment,
    onConfirm,
    handleOpenChange,
    t,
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

  const renderStepContent = () => {
    switch (currentStep) {
      case "select-time":
        return (
          <TimeSelectionStep
            doctorLanguages={doctorLanguages}
            consultationPrice={consultationPrice}
            hasDiscount={!!hasDiscount}
            oldPrice={oldPrice}
            consultationPlans={consultationPlans}
            loadingTariffs={loadingTariffs}
            selectedPlan={selectedPlan}
            setSelectedPlan={setSelectedPlan}
            availableDates={availableDates}
            selectedAppointmentDate={selectedAppointmentDate}
            setAppointmentDialogDate={setAppointmentDialogDate}
            backendOnSelectDate={handleDateChange}
            timeSlots={timeSlots}
            appointmentTimeSlot={appointmentTimeSlot}
            setAppointmentDialogTimeSlot={setAppointmentDialogTimeSlot}
            localSetSelectedTimeSlot={localSetSelectedTimeSlot}
          />
        );
      case "select-specialty":
        return (
          <SpecialtySelectionStep
            specialties={specialties}
            selectedSpecialtyId={selectedSpecialtyId}
            isLoadingSpecialties={isLoadingSpecialties}
            setSelectedSpecialtyId={setSelectedSpecialtyId}
            symptomsDescription={symptomsDescription}
            setSymptomsDescription={setSymptomsDescription}
            selectedDuration={selectedDuration}
            setSelectedDuration={setSelectedDuration}
          />
        );
      case "confirm-booking":
        return (
          <ConfirmationStep
            consultationPlans={consultationPlans}
            selectedPlan={selectedPlan}
            selectedDuration={selectedDuration}
            doctorFee={selectedDoctor?.fee || 0}
            cardsCarouselApi={cardsCarouselApi}
            setCardsCarouselApi={setCardsCarouselApi}
            currentCardSlide={currentCardSlide}
            setCurrentCardSlide={setCurrentCardSlide}
            isTopUpDialogOpen={isTopUpDialogOpen}
            setIsTopUpDialogOpen={setIsTopUpDialogOpen}
            onContinue={handleContinue}
            onCancel={handleCancel}
            isBooking={isBooking}
          />
        );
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
          <DialogClose className="rounded-full p-1 hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors">
            <X className="w-5 h-5 text-gray-500 dark:text-gray-400" />
          </DialogClose>
        </div>

        <div className="overflow-y-auto">
          {renderDoctorInfo()}
          {renderStepContent()}
        </div>

        {currentStep !== "confirm-booking" && (
          <div className="p-5 pt-2 flex items-center justify-between border-t dark:border-gray-700">
            <Button
              type="button"
              variant="outline"
              onClick={handleCancel}
              className="!bg-background hover:!bg-gray-100 dark:hover:!bg-gray-800 border border-primary dark:border-primary/70 rounded-xl h-10 text-primary dark:text-primary/90 font-montserrat font-medium text-base"
            >
              {buttonLabels.cancel}
            </Button>
            <Button
              type="button"
              onClick={handleContinue}
              disabled={isNextDisabled()}
              className="!bg-primary hover:!bg-[#c40f2d] dark:hover:!bg-primary/90 disabled:!bg-gray-300 dark:disabled:!bg-gray-700 disabled:cursor-not-allowed rounded-xl h-10 text-white font-montserrat font-medium text-base"
            >
              {buttonLabels.next}
            </Button>
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
}
