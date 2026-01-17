import { useMutation } from "@tanstack/react-query";
import { AxiosError } from "axios";
import { Loader2 } from "lucide-react";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import { useNavigate } from "react-router-dom";
import { toast } from "sonner";
import {
  AlertDialog,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  Button,
  InputOTP,
  InputOTPGroup,
  InputOTPSlot,
} from "@/components";
import {
  confirmProfileDeletionUsingPOST,
  deleteProfileUsingGET,
} from "@/services/generated/query-hooks-plus-med";
import { useAuthStore } from "@/stores/auth-store";

interface DeleteAccountDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function DeleteAccountDialog({
  open,
  onOpenChange,
}: DeleteAccountDialogProps) {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const authStore = useAuthStore();
  const [step, setStep] = useState<"confirm" | "otp">("confirm");
  const [otp, setOtp] = useState("");

  // Request OTP mutation
  const { mutate: requestOTP, isPending: isRequestingOTP } = useMutation({
    mutationFn: () => deleteProfileUsingGET(),
    onSuccess: () => {
      toast.success(t("dashboard.linkedDevices.devices.deleteAccount.otpSent"));
      setStep("otp");
    },
    onError: (error: AxiosError<{ message: string }>) => {
      toast.error(
        error.response?.data?.message ||
          t("dashboard.linkedDevices.devices.deleteAccount.otpError")
      );
    },
  });

  // Confirm deletion mutation
  const { mutate: confirmDeletion, isPending: isConfirming } = useMutation({
    mutationFn: (otpValue: string) =>
      confirmProfileDeletionUsingPOST({ otp: otpValue }),
    onSuccess: () => {
      toast.success(t("dashboard.linkedDevices.devices.deleteAccount.success"));
      authStore.auth.reset();
      navigate("/auth/signin");
    },
    onError: (error: AxiosError<{ message: string }>) => {
      toast.error(
        error.response?.data?.message ||
          t("dashboard.linkedDevices.devices.deleteAccount.confirmError")
      );
    },
  });

  const handleClose = () => {
    if (!isRequestingOTP && !isConfirming) {
      setStep("confirm");
      setOtp("");
      onOpenChange(false);
    }
  };

  const handleConfirm = () => {
    requestOTP();
  };

  const handleOTPSubmit = () => {
    if (otp.length === 6) {
      confirmDeletion(otp);
    } else {
      toast.error(
        t("dashboard.linkedDevices.devices.deleteAccount.invalidOtp")
      );
    }
  };

  return (
    <AlertDialog open={open} onOpenChange={handleClose}>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>
            {step === "confirm"
              ? t("dashboard.linkedDevices.devices.deleteAccount.confirmTitle")
              : t("dashboard.linkedDevices.devices.deleteAccount.otpTitle")}
          </AlertDialogTitle>
          <AlertDialogDescription>
            {step === "confirm"
              ? t(
                  "dashboard.linkedDevices.devices.deleteAccount.confirmDescription"
                )
              : t(
                  "dashboard.linkedDevices.devices.deleteAccount.otpDescription"
                )}
          </AlertDialogDescription>
        </AlertDialogHeader>

        {step === "otp" && (
          <div className="flex justify-center py-4">
            <InputOTP
              maxLength={6}
              value={otp}
              onChange={(value) => setOtp(value)}
              disabled={isConfirming}
            >
              <InputOTPGroup>
                <InputOTPSlot index={0} />
                <InputOTPSlot index={1} />
                <InputOTPSlot index={2} />
                <InputOTPSlot index={3} />
                <InputOTPSlot index={4} />
                <InputOTPSlot index={5} />
              </InputOTPGroup>
            </InputOTP>
          </div>
        )}

        <AlertDialogFooter>
          <AlertDialogCancel disabled={isRequestingOTP || isConfirming}>
            {t("dashboard.linkedDevices.devices.deleteAccount.cancel")}
          </AlertDialogCancel>
          {step === "confirm" ? (
            <Button
              variant="destructive"
              onClick={handleConfirm}
              disabled={isRequestingOTP}
            >
              {isRequestingOTP && (
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              )}
              {t("dashboard.linkedDevices.devices.deleteAccount.sendOtp")}
            </Button>
          ) : (
            <Button
              variant="destructive"
              onClick={handleOTPSubmit}
              disabled={otp.length !== 6 || isConfirming}
            >
              {isConfirming && (
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              )}
              {t("dashboard.linkedDevices.devices.deleteAccount.confirm")}
            </Button>
          )}
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}
