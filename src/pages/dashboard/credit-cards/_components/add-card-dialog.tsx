import { Button } from "@/components/ui/button";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
  type CarouselApi,
} from "@/components/ui/carousel";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { GlobalRoleEnum } from "@/enums/roles";
import { cn, formatNumberWithSpace } from "@/lib/utils";
import { CreditCardsAPI } from "@/services/credit-cards";
import { useAuthStore } from "@/stores/auth-store";
import { zodResolver } from "@hookform/resolvers/zod";
import { Loader2 } from "lucide-react";
import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { useTranslation } from "react-i18next";
import { toast } from "sonner";
import { createCardFormSchema, type CardFormData } from "../schema";

const CARD_BACKGROUNDS = Array.from(
  { length: 15 },
  (_, i) => `/images/card_type_images/card_background_${i + 1}.png`
);

const OTP_TIMER_SECONDS = 120;

interface AddCardDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

type DialogStep = "form" | "otp";

export function AddCardDialog({ open, onOpenChange }: AddCardDialogProps) {
  const { t } = useTranslation();
  const { auth } = useAuthStore();
  const [carouselApi, setCarouselApi] = useState<CarouselApi>();
  const [selectedBackground, setSelectedBackground] = useState(0);
  const [step, setStep] = useState<DialogStep>("form");
  const [cardId, setCardId] = useState<string | null>(null);
  const [maskedPhone, setMaskedPhone] = useState("");
  const [timer, setTimer] = useState(OTP_TIMER_SECONDS);
  const [isTimerRunning, setIsTimerRunning] = useState(false);
  const [otpCode, setOtpCode] = useState("");

  const form = useForm<CardFormData>({
    resolver: zodResolver(createCardFormSchema(t)),
    defaultValues: {
      cardName: "",
      cardNumber: undefined,
      expiryDate: "",
      mfo: "",
      transitAccount: "",
      isInsurance: false,
      insuranceNumber: "",
    },
    mode: "onChange",
  });

  const {
    register,
    handleSubmit,
    watch,
    setValue,
    reset,
    formState: { errors },
  } = form;
  const isInsurance = watch("isInsurance");
  const cardNumber = watch("cardNumber");
  const cardName = watch("cardName");
  const expiryDate = watch("expiryDate");

  const creditCardsApi = new CreditCardsAPI();
  const addCardMutation = creditCardsApi.useAddCard();
  const verifyCardMutation = creditCardsApi.useVerifyCard();
  const getVerificationCodeMutation = creditCardsApi.useGetVerificationCode();
  const addInsuranceCardMutation = creditCardsApi.useAddInsuranceCard();

  const isPatient = auth.user?.role?.includes(GlobalRoleEnum.PATIENT);

  useEffect(() => {
    if (!open) {
      setStep("form");
      reset();
      setOtpCode("");
      setCardId(null);
      setMaskedPhone("");
      setTimer(OTP_TIMER_SECONDS);
      setIsTimerRunning(false);
      setSelectedBackground(0);
    }
  }, [open, reset]);

  useEffect(() => {
    let interval: ReturnType<typeof setInterval>;
    if (isTimerRunning && timer > 0) {
      interval = setInterval(() => {
        setTimer((prev) => prev - 1);
      }, 1000);
    } else if (timer === 0) {
      setIsTimerRunning(false);
    }
    return () => clearInterval(interval);
  }, [isTimerRunning, timer]);

  useEffect(() => {
    if (!carouselApi) return;

    const onSelect = () => {
      setSelectedBackground(carouselApi.selectedScrollSnap());
    };

    carouselApi.on("select", onSelect);
    return () => {
      carouselApi.off("select", onSelect);
    };
  }, [carouselApi]);

  const formatExpiryDate = (value: string) => {
    const cleaned = value.replace(/\D/g, "");
    const limited = cleaned.slice(0, 4);
    if (limited.length > 2) {
      return `${limited.slice(0, 2)}/${limited.slice(2)}`;
    }
    return limited;
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, "0")}`;
  };

  const onSubmit = async (data: CardFormData) => {
    try {
      if (data.isInsurance) {
        await addInsuranceCardMutation.mutateAsync({
          series: data.insuranceNumber || "",
        });
        toast.success(t("creditCards.success.insuranceCardAdded"));
        onOpenChange(false);
      } else {
        const imagePath = CARD_BACKGROUNDS[selectedBackground];
        const imageFilename = imagePath.split("/").pop() || "";

        const response = await addCardMutation.mutateAsync({
          cardNumber: data.cardNumber,
          expireDate: data.expiryDate.replace("/", ""),
          cardName: data.cardName,
          image: imageFilename,
          mfo: data.mfo,
          tranzit: data.transitAccount as string,
        });

        if (response.data.verify) {
          toast.success(t("creditCards.success.cardAdded"));
          onOpenChange(false);
        } else {
          setCardId(response.data.id);
          setMaskedPhone(response.data.maskedPhoneNumber || "");
          setStep("otp");
          setTimer(OTP_TIMER_SECONDS);
          setIsTimerRunning(true);
        }
      }
    } catch {
      toast.error(t("creditCards.errors.addCardFailed"));
    }
  };

  const handleVerifyOtp = async () => {
    if (!cardId || !otpCode) return;

    try {
      const response = await verifyCardMutation.mutateAsync({
        id: cardId,
        code: otpCode,
      });

      if (response?.data) {
        toast.success(t("creditCards.success.cardVerified"));
      } else {
        toast.success(t("creditCards.success.cardAdded"));
      }

      onOpenChange(false);
    } catch (error: unknown) {
      const errorMessage =
        (error as { response?: { data?: { message?: string } } })?.response
          ?.data?.message || t("creditCards.errors.verificationFailed");
      toast.error(errorMessage);
    }
  };

  const handleResendCode = async () => {
    if (!cardId) return;

    try {
      await getVerificationCodeMutation.mutateAsync({ id: cardId });
      // setTimer(OTP_TIMER_SECONDS);
      // setIsTimerRunning(true);
      // setOtpCode("");
      // toast.success(t("creditCards.success.codeSent"));
    } catch {
      toast.error(t("creditCards.errors.resendFailed"));
    }
  };

  const isLoading =
    addCardMutation.isPending ||
    verifyCardMutation.isPending ||
    getVerificationCodeMutation.isPending ||
    addInsuranceCardMutation.isPending;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="!max-w-sm max-h-[100vh] rounded-2xl overflow-y-auto p-4">
        <DialogHeader>
          <DialogTitle className="sr-only">
            {t("creditCards.addNewCard")}
          </DialogTitle>
        </DialogHeader>

        {step === "form" ? (
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
            {!isInsurance && (
              <div className="relative">
                <Carousel
                  setApi={setCarouselApi}
                  opts={{ loop: true }}
                  className="w-full max-w-xs mx-auto"
                >
                  <CarouselContent>
                    {CARD_BACKGROUNDS.map((bg, index) => (
                      <CarouselItem key={index}>
                        <div className="relative rounded-lg overflow-hidden aspect-[1.6/1]">
                          <img
                            src={bg}
                            alt={`Card background ${index + 1}`}
                            className="w-full h-full object-cover"
                          />
                          <div className="absolute inset-0 p-3 flex flex-col justify-between text-white">
                            <div className="font-semibold text-sm truncate">
                              {cardName || "Card Name"}
                            </div>
                            <div className="space-y-0.5">
                              <div className="text-sm font-montserrat tracking-wider">
                                {formatNumberWithSpace(
                                  Number(cardNumber),
                                  "card"
                                )}
                              </div>
                              <div className="text-xs">
                                {expiryDate || "__ __"}
                              </div>
                            </div>
                          </div>
                        </div>
                      </CarouselItem>
                    ))}
                  </CarouselContent>
                  <CarouselPrevious
                    type="button"
                    className="left-[-16px] h-8 w-8"
                  />
                  <CarouselNext
                    type="button"
                    className="right-[-16px] h-8 w-8"
                  />
                </Carousel>

                <div className="flex justify-center items-center gap-1 mt-2 text-xs text-muted-foreground">
                  <span className="font-medium text-primary">
                    {selectedBackground + 1}
                  </span>
                  <span>/</span>
                  <span>{CARD_BACKGROUNDS.length}</span>
                </div>
              </div>
            )}

            {isPatient && (
              <div className="flex items-center space-x-2">
                <Checkbox
                  id="insurance"
                  checked={isInsurance}
                  onCheckedChange={(checked) =>
                    setValue("isInsurance", checked as boolean, {
                      shouldValidate: true,
                    })
                  }
                />
                <label
                  htmlFor="insurance"
                  className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
                >
                  APEX sug'urta kartasi
                </label>
              </div>
            )}

            {/* Form Fields */}
            <div className="space-y-3">
              {isInsurance ? (
                <div className="space-y-1">
                  <Label htmlFor="insuranceNumber" className="text-xs">
                    {t("creditCards.insuranceNumber")}
                  </Label>
                  <Input
                    id="insuranceNumber"
                    {...register("insuranceNumber")}
                    placeholder={t("creditCards.insuranceNumberPlaceholder")}
                    className={cn(
                      "h-9",
                      errors.insuranceNumber && "border-red-500"
                    )}
                  />
                  {errors.insuranceNumber && (
                    <p className="text-xs text-red-500">
                      {errors.insuranceNumber.message}
                    </p>
                  )}
                </div>
              ) : (
                <>
                  <div className="space-y-1">
                    <Label htmlFor="cardName" className="text-xs">
                      {t("creditCards.cardName")}
                    </Label>
                    <Input
                      id="cardName"
                      {...register("cardName")}
                      onChange={(e) => {
                        if (e.target.value.length <= 20) {
                          setValue("cardName", e.target.value, {
                            shouldValidate: true,
                          });
                        }
                      }}
                      placeholder={t("creditCards.cardNamePlaceholder")}
                      maxLength={20}
                      className={cn("h-9", errors.cardName && "border-red-500")}
                    />
                    {errors.cardName && (
                      <p className="text-xs text-red-500">
                        {errors.cardName.message}
                      </p>
                    )}
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div className="space-y-1">
                      <Label htmlFor="cardNumber" className="text-xs">
                        {t("creditCards.cardNumber")}
                      </Label>
                      <Input
                        id="cardNumber"
                        value={formatNumberWithSpace(cardNumber, "card")} // Remove Number() conversion
                        onChange={(e) => {
                          const cleaned = e.target.value.replace(/\D/g, "");
                          if (cleaned.length <= 16) {
                            setValue("cardNumber", cleaned, {
                              shouldValidate: true,
                            });
                          }
                        }}
                        placeholder="0000 0000 0000 0000"
                        maxLength={19}
                        className={cn(
                          "h-9",
                          errors.cardNumber && "border-red-500"
                        )}
                      />
                      {errors.cardNumber && (
                        <p className="text-xs text-red-500">
                          {errors.cardNumber.message}
                        </p>
                      )}
                    </div>

                    <div className="space-y-1">
                      <Label htmlFor="expiryDate" className="text-xs">
                        {t("creditCards.expiryDate")}
                      </Label>
                      <Input
                        id="expiryDate"
                        value={expiryDate}
                        onChange={(e) => {
                          const rawValue = e.target.value;
                          const cleaned = rawValue.replace(/\D/g, "");
                          setValue("expiryDate", formatExpiryDate(cleaned), {
                            shouldValidate: true,
                          });
                        }}
                        placeholder="MM/YY"
                        maxLength={5}
                        className={cn(
                          "h-9",
                          errors.expiryDate && "border-red-500"
                        )}
                      />
                      {errors.expiryDate && (
                        <p className="text-xs text-red-500">
                          {errors.expiryDate.message}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="space-y-1">
                    <Label htmlFor="mfo" className="text-xs">
                      {t("creditCards.mfo")}
                    </Label>
                    <Input
                      id="mfo"
                      {...register("mfo")}
                      placeholder={t("creditCards.mfoPlaceholder")}
                      className={cn("h-9", errors.mfo && "border-red-500")}
                    />
                    {errors.mfo && (
                      <p className="text-xs text-red-500">
                        {errors.mfo.message}
                      </p>
                    )}
                  </div>

                  <div className="space-y-1">
                    <Label htmlFor="transitAccount" className="text-xs">
                      {t("creditCards.transitAccount")}
                    </Label>
                    <Input
                      id="transitAccount"
                      {...register("transitAccount")}
                      placeholder={t("creditCards.transitAccountPlaceholder")}
                      className={cn(
                        "h-9",
                        errors.transitAccount && "border-red-500"
                      )}
                    />
                    {errors.transitAccount && (
                      <p className="text-xs text-red-500">
                        {errors.transitAccount.message}
                      </p>
                    )}
                  </div>
                </>
              )}
            </div>

            <Button
              type="submit"
              disabled={isLoading}
              className="w-full bg-primary hover:bg-primary text-white font-medium h-10"
            >
              {isLoading ? (
                <Loader2 className="w-4 h-4 animate-spin" />
              ) : (
                t("creditCards.save")
              )}
            </Button>
          </form>
        ) : (
          <div className="space-y-4">
            <div className="text-center space-y-1">
              <h3 className="text-base font-semibold">
                {t("creditCards.verifyCard")}
              </h3>
              <p className="text-muted-foreground text-xs">
                {t("creditCards.otpSentTo", { phone: maskedPhone })}
              </p>
            </div>

            <div className="text-center">
              <span
                className={cn(
                  "text-lg font-sans font-semibold",
                  timer <= 30 ? "text-red-500" : "text-primary"
                )}
              >
                {formatTime(timer)}
              </span>
            </div>

            <div className="space-y-1">
              <Label htmlFor="otpCode" className="text-xs">
                {t("creditCards.smsCode")}
              </Label>
              <Input
                id="otpCode"
                value={otpCode}
                onChange={(e) => {
                  const value = e.target.value.replace(/\D/g, "");
                  if (value.length <= 6) {
                    setOtpCode(value);
                  }
                }}
                placeholder={t("creditCards.enterSmsCode")}
                maxLength={6}
                className="text-center tracking-widest h-10"
              />
            </div>

            {/* Action Buttons */}
            <div className="space-y-2">
              <Button
                type="button"
                onClick={handleVerifyOtp}
                disabled={isLoading || otpCode.length < 4}
                className="w-full bg-primary hover:bg-primary text-white font-medium h-10"
              >
                {isLoading ? (
                  <Loader2 className="w-4 h-4 animate-spin" />
                ) : (
                  t("creditCards.verify")
                )}
              </Button>

              {timer === 0 && (
                <Button
                  type="button"
                  variant="outline"
                  onClick={handleResendCode}
                  disabled={isLoading}
                  className="w-full h-9"
                >
                  {t("creditCards.resendCode")}
                </Button>
              )}

              <Button
                type="button"
                variant="ghost"
                onClick={() => setStep("form")}
                disabled={isLoading}
                className="w-full h-9 text-sm"
              >
                {t("common.back")}
              </Button>
            </div>
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
}
