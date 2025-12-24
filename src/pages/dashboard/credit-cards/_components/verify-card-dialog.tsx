import { AlertTriangle, Loader2, Clock } from "lucide-react";
import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { cn } from "@/lib/utils";
import type { CreditCard } from "@/services/credit-cards";
import { CreditCardsAPI } from "@/services/credit-cards";
import { AxiosError } from "axios";

const OTP_TIMER_SECONDS = 120;

interface VerifyCardDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  card: CreditCard | null;
}

export function VerifyCardDialog({
  open,
  onOpenChange,
  card,
}: VerifyCardDialogProps) {
  const { t } = useTranslation();
  const [otpCode, setOtpCode] = useState("");
  const [timer, setTimer] = useState(OTP_TIMER_SECONDS);
  const [isTimerRunning, setIsTimerRunning] = useState(false);

  const creditCardsApi = new CreditCardsAPI();
  const verifyCardMutation = creditCardsApi.useVerifyCard();
  const getVerificationCodeMutation = creditCardsApi.useGetVerificationCode();

  const handleRequestCode = async () => {
    if (!card?.id) return;

    try {
      await getVerificationCodeMutation.mutateAsync(
        {
          id: card.id,
        },
        {
          onSuccess: () => {
            setTimer(OTP_TIMER_SECONDS);
            setIsTimerRunning(true);
            setOtpCode("");
            toast.success(t("creditCards.success.codeSent"));
          },
          onError: (err) => {
            console.error("Error requesting verification code:", err);
            if (err instanceof AxiosError) {
              if (err.response?.data.statusName === "external_error") {
                toast.error(
                  err.response?.data.error?.message || "External service error."
                );
              }
            }
          },
        }
      );
    } catch {
      toast.error(t("creditCards.errors.resendFailed"));
    }
  };

  useEffect(() => {
    if (open && card) {
      // Request verification code when dialog opens
      handleRequestCode();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open, card]);

  useEffect(() => {
    if (!open) {
      setOtpCode("");
      setTimer(OTP_TIMER_SECONDS);
      setIsTimerRunning(false);
    }
  }, [open]);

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

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, "0")}:${secs
      .toString()
      .padStart(2, "0")}`;
  };

  const handleVerifyCard = async () => {
    if (!card || !otpCode) return;

    try {
      await verifyCardMutation.mutateAsync({
        id: card.id,
        code: otpCode,
      });
      toast.success(t("creditCards.success.cardVerified"));
      onOpenChange(false);
    } catch (error: unknown) {
      const errorMessage =
        (error as { response?: { data?: { message?: string } } })?.response
          ?.data?.message || t("creditCards.errors.verificationFailed");
      toast.error(errorMessage);
    }
  };

  const getImagePath = (url: string): string => {
    const fileName = url.split("/").pop();
    return fileName ? `/images/${fileName}` : "";
  };

  if (!card) return null;

  const imageURL = getImagePath(card.image);

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="!max-w-md rounded-2xl overflow-hidden p-0">
        <DialogHeader className="sr-only">
          <DialogTitle>{t("creditCards.verifyCard")}</DialogTitle>
        </DialogHeader>

        <div className="space-y-4">
          {/* Card Image with Warning Overlay */}
          <div className="relative">
            <img
              src={imageURL}
              alt={card.name}
              className="w-full h-auto object-cover aspect-[358/184]"
            />

            {/* Warning Overlay */}
            <div className="absolute inset-0 bg-red-500/90 flex items-center justify-center p-6">
              <div className="flex items-start gap-3 text-white">
                <AlertTriangle className="h-8 w-8 flex-shrink-0 mt-1" />
                <div>
                  <p className="text-lg font-semibold leading-tight">
                    {t("creditCards.cardNotActivated")}
                  </p>
                  <p className="text-sm mt-1 opacity-90">
                    {t("creditCards.pleaseActivateCard")}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Verification Form */}
          <div className="px-6 pb-6 space-y-4">
            <div className="space-y-2">
              <Label htmlFor="otpCode" className="text-sm font-medium">
                {t("creditCards.enterCode")}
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
                className="text-center tracking-widest h-12 text-lg"
              />
            </div>

            {/* Timer */}
            <div className="flex items-center justify-center gap-2 text-sm">
              <Clock
                className={cn(
                  "h-4 w-4",
                  timer <= 30 ? "text-red-500" : "text-primary"
                )}
              />
              <span
                className={cn(
                  "font-mono font-semibold",
                  timer <= 30 ? "text-red-500" : "text-primary"
                )}
              >
                {formatTime(timer)}
              </span>
            </div>

            {/* Action Buttons */}
            <div className="space-y-2">
              <Button
                type="button"
                onClick={handleVerifyCard}
                disabled={
                  verifyCardMutation.isPending ||
                  otpCode.length < 4 ||
                  !isTimerRunning
                }
                className="w-full bg-primary hover:bg-primary/90 text-white font-medium h-12 text-base"
              >
                {verifyCardMutation.isPending ? (
                  <Loader2 className="w-5 h-5 animate-spin" />
                ) : (
                  t("creditCards.verify")
                )}
              </Button>

              {timer === 0 && (
                <Button
                  type="button"
                  variant="outline"
                  onClick={handleRequestCode}
                  disabled={getVerificationCodeMutation.isPending}
                  className="w-full h-10"
                >
                  {getVerificationCodeMutation.isPending ? (
                    <Loader2 className="w-4 h-4 animate-spin" />
                  ) : (
                    t("creditCards.resendCode")
                  )}
                </Button>
              )}
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
