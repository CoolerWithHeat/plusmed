import { useQueryClient } from "@tanstack/react-query";
import { AxiosError } from "axios";
import { Copy, Phone, Star, X } from "lucide-react";
import type { Dispatch, MouseEvent, SetStateAction } from "react";
import { useEffect, useMemo, useState } from "react";
import { useTranslation } from "react-i18next";
import { useNavigate } from "react-router-dom";
import { toast } from "sonner";
import outgoingCallRingtone from "@/assets/ringtones/outgoing-call.mp3";
import { LANGUAGES } from "@/constants/locale";
import { CallProviders, CallTypes } from "@/enums/call-types";
import { StatusCodeEnum } from "@/enums/status-code";
import { useStompSocket } from "@/hooks/socket/use-general-socket";
import { useClipboard } from "@/hooks/use-copy";
import { cn } from "@/lib/utils";
import { getCardsImagePath } from "@/pages/client-dashboard/credit-cards";
import { AddNewCardButton } from "@/pages/main-landing/pages/specialist-profile/_components/_shared";
import { IncomeCallService } from "@/services/_authenticated/income-call";
import { type CreditCard, CreditCardsAPI } from "@/services/credit-cards";
import { useAuthStore } from "@/stores/auth-store";
import type {
  DoctorAvailabilityResponse,
  StartCallResponse,
} from "@/types/_authenticated/call";
import type { Doctor } from "@/types/doctor";
import { Button } from "../../ui/button";
import {
  Carousel,
  type CarouselApi,
  CarouselContent,
  CarouselItem,
} from "../../ui/carousel";
import { Dialog, DialogClose, DialogContent } from "../../ui/dialog";
import CallPopup from "../call-popup";
import { TopUpDialog } from "../transfer-money-modal";
import { useCallStartStore } from "./call-store";

interface Props {
  readonly specialties: Partial<Doctor>;
  readonly dialogValues: {
    open: boolean;
    setOpen: Dispatch<SetStateAction<boolean>>;
  };
}

const { useIsReadyToCall } = new IncomeCallService();

export default function CallSpecialties({ specialties, dialogValues }: Props) {
  const { t } = useTranslation();
  const creditCardsApi = new CreditCardsAPI();
  const { data: cardsResponse, isLoading } = creditCardsApi.useGetCardsList();
  const cards = cardsResponse?.data || [];

  const {
    mutateAsync,
    isPending: isReadyToCallPending,
    data,
  } = useIsReadyToCall();

  const [showCallPopup, setShowCallPopup] = useState(false);
  const [audio] = useState(new Audio(outgoingCallRingtone));
  const [topUpDialogOpen, setIsTopUpDialogOpen] = useState<boolean>(false);
  const [carouselApi, setCarouselApi] = useState<CarouselApi>();
  const [currentCardSlide, setCurrentCardSlide] = useState(0);
  const [readyStatus, setReadyStatus] = useState(false);
  const { client, connected } = useStompSocket();
  const { isCalling } = useCallStartStore();
  const [card, setCard] = useState<CreditCard | null>(null);
  const {
    auth: { user },
  } = useAuthStore();

  const navigate = useNavigate();
  const { copyToClipboard, isCopied } = useClipboard();
  const queryClient = useQueryClient();

  const doctorLanguages = LANGUAGES.filter((lang) =>
    specialties?.consultationLanguages?.some((docLang) =>
      lang.value.toLowerCase().startsWith(docLang.toLowerCase())
    )
  );

  // Calculate cost (1 minute consultation by default)
  const totalCost = specialties?.fee || 0;

  // Check if the currently selected card has insufficient funds
  const selectedCard = cards[currentCardSlide];
  const hasInsufficientFunds =
    totalCost !== undefined &&
    selectedCard?.balance !== undefined &&
    (selectedCard.balance === 0 || selectedCard.balance < totalCost);

  const handleDoctorAvailability = (response: DoctorAvailabilityResponse) => {
    if (!response || !response.readyToCall || !client?.connected) {
      setReadyStatus(false);
      return;
    }

    if (
      response.readyToCall &&
      response.scheduleCall &&
      response?.appointmentId
    ) {
      const content = JSON.stringify({
        action: CallTypes.startCall,
        appointmentId: response.appointmentId,
      });

      setReadyStatus(true);
      client?.publish({
        destination: "/encounter",
        body: content,
      });
    }

    if (response.readyToCall && !response.scheduleCall) {
      setReadyStatus(true);
    }
  };

  useEffect(() => {
    if (data) {
      handleDoctorAvailability(data?.data as DoctorAvailabilityResponse);
    }
  }, [data]);

  const rating = specialties?.rating || 4.5;
  const doctorImage = specialties?.profileImageUrl || "/placeholder-doctor.png";
  const specializations = specialties?.speciality || [];

  const experience = specialties
    ? `${specialties.experience} ${t("common.year")}`
    : "";

  const consultationPrice = specialties
    ? `1 ${t(
        "landing-parts.doctor-profile.minute"
      )} / ${specialties?.fee?.toLocaleString()} UZS`
    : `1 ${t("landing-parts.doctor-profile.minute")} / 0 UZS`;

  const handleCallClick = () => {
    mutateAsync(
      { doctorId: specialties?.id as number },
      {
        onSuccess: (res) => {
          if (res.statusName === StatusCodeEnum.ready_to_call_success) {
            toast.success(res?.message);
          }
          setShowCallPopup(true);
          dialogValues.setOpen(false); // Close the specialties dialog
        },
        onError: (err) => {
          if (err instanceof AxiosError) {
            toast.error(
              err.response?.data.message || t("errors.something_went_wrong")
            );
          }
        },
      }
    );
  };

  function onStartCall() {
    if (!client?.connected) return;

    const content = JSON.stringify({
      action: CallTypes.startCall,
      patientId: Number.parseInt(`${user?.id}`),
      doctorId: specialties.id as number,
      cardId: card?.id,
      instantWithdrawal: readyStatus,
      type:
        user?.role === "doctor"
          ? CallProviders.DOCTOR_TO_DOCTOR
          : CallProviders.PATIENT_TO_DOCTOR,
    });

    client?.publish({
      destination: "/instantencounter",
      body: content,
    });

    audio.play();
    audio.loop = true;
  }

  // Cleanup audio and queries
  useEffect(() => {
    return () => {
      audio.pause();
      queryClient.removeQueries({
        exact: true,
        queryKey: ["isReadyToCall"],
      });
    };
  }, []);

  useEffect(() => {
    if (isCalling) {
      audio.pause();
    }
  }, [isCalling]);

  // Subscribe to WebSocket for call responses
  useEffect(() => {
    if (!user || !user.role || !connected || !client) {
      return;
    }

    const path = `/topic/${user.role.toLocaleLowerCase()}-${user.id}`;

    const subscription = client.subscribe(path, (message) => {
      const response = JSON.parse(message.body) as StartCallResponse;

      if (
        response.action === CallTypes.declineCall ||
        response.action === CallTypes.acceptedCall
      ) {
        dialogValues.setOpen(false);
      }
    });

    return () => {
      subscription?.unsubscribe();
    };
  }, [client, connected, user]);

  function onTopUp(e: MouseEvent<HTMLButtonElement>) {
    e.stopPropagation();
    e.preventDefault();
    setIsTopUpDialogOpen(true);
  }

  function onDialogClose() {
    setShowCallPopup(false);
    dialogValues.setOpen(false);
    setCarouselApi(undefined);
    setCard(null);
    setReadyStatus(false);
    setIsTopUpDialogOpen(false);
    audio.pause();
  }

  const isDoctorBusy = useMemo(() => {
    return !readyStatus && data?.data?.readyToCall === false;
  }, [readyStatus, data]);

  // Handle carousel slide change
  useEffect(() => {
    if (!carouselApi) return;

    const onSelect = () => {
      setCurrentCardSlide(carouselApi.selectedScrollSnap());
      // Set selected card based on slide index
      const slideIndex = carouselApi.selectedScrollSnap();
      if (slideIndex < cards.length) {
        setCard(cards[slideIndex]);
      } else {
        setCard(null);
      }
    };

    carouselApi.on("select", onSelect);

    // Set initial card
    if (cards.length > 0) {
      setCard(cards[0]);
    }

    return () => {
      carouselApi.off("select", onSelect);
    };
  }, [carouselApi, cards]);

  return (
    <>
      <Dialog onOpenChange={onDialogClose} open={dialogValues.open}>
        <DialogContent
          showCloseButton={false}
          className="sm:max-w-[400px] p-0 gap-0 rounded-3xl overflow-hidden border-none shadow-xl"
        >
          <div className="flex justify-end px-4 pt-3 pb-0">
            <DialogClose className="rounded-full p-2 mr-2 mb-2 hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors">
              <X className="w-5 h-5 text-gray-500 dark:text-gray-400" />
            </DialogClose>
          </div>

          {/* Doctor Info Section */}
          <div className="px-5 pb-3">
            <div className="flex gap-3">
              <img
                src={doctorImage}
                alt={specialties?.fullName}
                className="w-20 h-25 rounded-xl object-cover flex-shrink-0 shadow-sm"
              />
              <div className="flex-1 min-w-0">
                <div className="flex items-start justify-between gap-2 mb-2">
                  <h3 className="font-bold font-montserrat text-base dark:text-gray-300 text-[#000D24] leading-tight text-wrap">
                    {specialties?.fullName}
                  </h3>
                  <div className="flex items-center gap-0.5 bg-danger/10 px-2 py-0.5 rounded-full flex-shrink-0">
                    <span className="text-xs font-semibold text-danger">
                      {rating}
                    </span>
                    <Star className="w-3 h-3 fill-danger text-danger" />
                  </div>
                </div>
                <div className="space-y-1.5">
                  <p className="text-[11px] text-text-secondary font-montserrat leading-tight">
                    <span className="font-semibold dark:text-gray-300">
                      {t("landing-parts.doctor-profile.specialization")}:
                    </span>{" "}
                    <span className="text-[#000D24] dark:text-gray-300 font-medium">
                      {specializations.join(", ")}
                    </span>
                  </p>
                  <p className="text-[11px] text-text-secondary font-montserrat leading-tight">
                    <span className="font-semibold dark:text-gray-300">
                      {t("landing-parts.doctor-profile.experience")}:
                    </span>{" "}
                    <span className="text-[#000D24] font-medium dark:text-gray-300">
                      {experience}
                    </span>
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Consultation Language & Price Section */}
          <div className="px-5 pb-3 border-b border-gray-100 dark:border-gray-700">
            <p className="text-xs text-gray-600 dark:text-gray-400 font-montserrat mb-2 font-medium">
              {t("landing-parts.doctor-profile.consultation-language")}
            </p>
            <div className="flex items-center justify-between gap-3">
              <div className="flex gap-1.5 flex-wrap">
                {doctorLanguages.length > 0 ? (
                  doctorLanguages.map((lang) => (
                    <div
                      key={lang.value}
                      className="w-6 h-6 rounded-full bg-gray-100 dark:bg-gray-700 overflow-hidden flex items-center justify-center shadow-sm"
                    >
                      <img
                        src={`https://flagcdn.com/w40/${lang.countryCode.toLowerCase()}.png`}
                        alt={lang.label}
                        className="w-full h-full object-cover"
                      />
                    </div>
                  ))
                ) : (
                  <span className="text-xs text-gray-400 dark:text-gray-500 italic">
                    {t("landing-parts.doctor-profile.no-languages")}
                  </span>
                )}
              </div>
              <div className="text-right flex-shrink-0">
                <p className="font-bold font-montserrat text-sm text-primary whitespace-nowrap">
                  {consultationPrice}
                </p>
              </div>
            </div>
          </div>

          {/* Doctor Availability Message */}
          {isDoctorBusy && (
            <div className="px-5 py-3 text-center text-sm text-gray-600 dark:text-gray-400">
              {t(
                "landing-parts.doctor-profile.doctor-busy",
                "Right now doctor is consulting the patient, please call later"
              )}
            </div>
          )}

          <div className="p-4">
            {isLoading ? (
              <Carousel
                setApi={setCarouselApi}
                className="w-full"
                opts={{ align: "start" }}
              >
                <ChatCardCarouselSkeleton />
              </Carousel>
            ) : (
              <Carousel
                setApi={setCarouselApi}
                className="w-full"
                opts={{ align: "start" }}
              >
                <CarouselContent className="-ml-2">
                  {cards.map((cardItem) => {
                    const imageURL = getCardsImagePath(cardItem?.image);
                    // Check if this specific card has insufficient funds
                    const cardHasInsufficientFunds =
                      totalCost !== undefined &&
                      cardItem.balance !== undefined &&
                      (cardItem.balance === 0 || cardItem.balance < totalCost);
                    return (
                      <CarouselItem key={cardItem.id} className="pl-2">
                        <div
                          className={cn(
                            "relative group max-w-xl",
                            !cardItem.verify && "cursor-pointer"
                          )}
                          onClick={(e) => {
                            // if card is not verified, open verify card dialog
                            if (!cardItem.verify) {
                              e.preventDefault();
                              e.stopPropagation();
                            }
                          }}
                        >
                          {/* Insufficient Funds Warning */}
                          {cardHasInsufficientFunds && (
                            <div className="absolute z-10 w-full bottom-16 mb-3 bg-red-600 text-white px-4 py-4 text-sm font-semibold text-center">
                              {t("creditCards.insufficientFunds")}
                            </div>
                          )}

                          <div className="transition-transform duration-300 relative">
                            {/* Muted overlay when insufficient funds */}
                            {cardHasInsufficientFunds && (
                              <div className="absolute inset-0 bg-muted/70 dark:bg-muted/80 rounded-3xl z-[5]" />
                            )}

                            <img
                              src={imageURL}
                              alt={cardItem.name}
                              className={cn(
                                "w-full h-auto rounded-3xl object-cover aspect-[358/184]",
                                cardHasInsufficientFunds &&
                                  "opacity-50 grayscale"
                              )}
                            />

                            {cardItem.cardTypeImage && (
                              <img
                                src={cardItem.cardTypeImage}
                                alt={`${cardItem.cardType} icon`}
                                className="absolute top-4 right-4 w-12 h-12 object-contain"
                              />
                            )}

                            <div className="absolute inset-0 p-4 flex flex-col justify-between text-white">
                              <div className="flex justify-between items-start">
                                <div className="text-white">
                                  <button
                                    type="button"
                                    onClick={(e) =>
                                      onTopUp(
                                        e as MouseEvent<HTMLButtonElement>
                                      )
                                    }
                                    className="bg-yellow-400 hover:bg-yellow-500 text-gray-900 px-4 py-2 rounded-lg font-semibold text-sm transition-colors"
                                  >
                                    {t("creditCards.topUp")}
                                  </button>
                                  <div className="text-md opacity-90 mt-2">
                                    {cardItem.name}
                                  </div>
                                </div>
                              </div>

                              {/* Bottom Section */}
                              <div className="space-y-3">
                                <div className="flex items-center justify-between">
                                  <div className="flex items-center gap-2">
                                    <span className="text-base font-mono tracking-wider">
                                      {cardItem?.number}
                                    </span>
                                    {cardItem.number && (
                                      <button
                                        type="button"
                                        onClick={(e) => {
                                          e.stopPropagation();
                                          copyToClipboard(
                                            cardItem.number.replace(/\s/g, ""),
                                            t("creditCards.cardNumberCopied")
                                          );
                                        }}
                                        className="hover:opacity-70 transition-opacity active:scale-95"
                                        aria-label="Copy card number"
                                      >
                                        <Copy
                                          className={`h-4 w-4 cursor-pointer ${
                                            isCopied ? "text-white" : ""
                                          }`}
                                        />
                                      </button>
                                    )}
                                  </div>
                                  <span className="text-xs">
                                    {cardItem.expireDate || ""}
                                  </span>
                                </div>
                                {!cardItem.verify && (
                                  <div className="text-xs bg-yellow-500/20 text-yellow-300 px-3 py-1.5 rounded-md font-medium">
                                    {t("creditCards.pendingVerification")}
                                  </div>
                                )}
                              </div>
                            </div>
                          </div>
                        </div>
                      </CarouselItem>
                    );
                  })}
                  <CarouselItem className="pl-2">
                    <AddNewCardButton
                      onClick={() => navigate("/dashboard/credit-cards")}
                    />
                  </CarouselItem>
                </CarouselContent>
              </Carousel>
            )}
          </div>

          {/* Carousel Indicators */}
          <div className="flex justify-center gap-2">
            {[...Array(cards.length + 1)].map((_, index) => (
              <button
                type="button"
                key={index}
                onClick={() => {
                  carouselApi?.scrollTo(index);
                  setCurrentCardSlide(index);
                }}
                className={cn(
                  "w-2.5 h-2.5 rounded-full transition-all",
                  currentCardSlide === index
                    ? "bg-primary w-5"
                    : "bg-gray-300 dark:bg-gray-600"
                )}
              />
            ))}
          </div>

          {/* Call Button */}
          <div className="p-4">
            <Button
              isLoading={isReadyToCallPending}
              onClick={handleCallClick}
              disabled={isDoctorBusy || hasInsufficientFunds}
              className="w-full !bg-primary hover:!bg-primary dark:hover:!bg-primary/90 active:!bg-primary rounded-xl h-11 text-white font-montserrat font-semibold text-sm transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <Phone className="w-4 h-4 mr-2 text-white fill-white" />
              {t("landing-parts.doctor-profile.call-dialog.call-button")}
            </Button>
          </div>
        </DialogContent>
      </Dialog>

      {/* CallPopup Modal */}
      {showCallPopup && specialties && (
        <CallPopup
          doctorInfo={specialties as Doctor}
          onClose={() => setShowCallPopup(false)}
          onStartCall={() => onStartCall()}
        />
      )}

      <TopUpDialog open={topUpDialogOpen} onOpenChange={setIsTopUpDialogOpen} />
    </>
  );
}

function ChatCardCarouselSkeleton() {
  return (
    <CarouselItem className="pl-2">
      <div className="relative max-w-xl animate-pulse">
        <div
          className={cn(
            "w-full aspect-[358/184] rounded-3xl overflow-hidden",
            "bg-gray-200 dark:bg-gray-800"
          )}
        />

        <div className="absolute inset-0 p-4 flex flex-col justify-between">
          <div className="flex justify-between items-start">
            <div className="space-y-3">
              <div className="h-9 w-24 rounded-lg bg-gray-300 dark:bg-gray-700" />

              <div className="h-4 w-32 rounded bg-gray-300 dark:bg-gray-700" />
            </div>

            <div className="h-12 w-12 rounded-full bg-gray-300 dark:bg-gray-700" />
          </div>

          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <div className="h-4 w-40 rounded bg-gray-300 dark:bg-gray-700" />

              <div className="h-3 w-10 rounded bg-gray-300 dark:bg-gray-700" />
            </div>

            <div className="h-6 w-44 rounded-md bg-gray-300 dark:bg-gray-700" />
          </div>
        </div>
      </div>
    </CarouselItem>
  );
}
