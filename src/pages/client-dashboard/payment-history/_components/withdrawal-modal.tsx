import { useQueryClient } from "@tanstack/react-query";
import { Loader2 } from "lucide-react";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { PaymentService } from "@/services/_authenticated/payments";

const MINIMUM_WITHDRAWAL = 200000;
const REQUEST_STEP = 1;
const STATUS_STEP = 2;

interface WithdrawalModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  withdrawableBalance: number;
}

const { useWithdrawalRequest } = new PaymentService();

export function WithdrawalModal({
  open,
  onOpenChange,
  withdrawableBalance,
}: WithdrawalModalProps) {
  const { t } = useTranslation();
  const queryClient = useQueryClient();
  const [amount, setAmount] = useState("");
  const [displayAmount, setDisplayAmount] = useState("");
  const [currentStep, setCurrentStep] = useState(REQUEST_STEP);
  const [statusText, setStatusText] = useState("");

  const { mutateAsync: withdrawalRequest, isPending } = useWithdrawalRequest();

  // Format number with thousands separator
  const formatNumber = (value: string): string => {
    const numericValue = value.replace(/\D/g, "");
    if (!numericValue) return "";
    return Number(numericValue).toLocaleString();
  };

  // Handle input change with formatting
  const handleAmountChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const inputValue = e.target.value;
    const numericValue = inputValue.replace(/\D/g, "");
    setAmount(numericValue);
    setDisplayAmount(formatNumber(numericValue));
  };

  // Validation
  const numericAmount = Number(amount);
  const isValidAmount = numericAmount > 0;
  const isMinimumMet = numericAmount >= MINIMUM_WITHDRAWAL;
  const isBelowBalance = numericAmount <= withdrawableBalance;
  const canSubmit =
    isValidAmount && isMinimumMet && isBelowBalance && !isPending;

  // Error messages
  const getErrorMessage = (): string | null => {
    if (!isValidAmount || !amount) return null;
    if (!isMinimumMet) {
      return t("dashboard.paymentHistory.withdrawal.minimumError", {
        minimum: MINIMUM_WITHDRAWAL.toLocaleString(),
      });
    }
    if (!isBelowBalance) {
      return t("dashboard.paymentHistory.withdrawal.insufficientFunds");
    }
    return null;
  };

  const handleSubmit = async () => {
    if (!canSubmit) return;

    try {
      const response = await withdrawalRequest(numericAmount);
      setStatusText(
        (typeof response?.data === "string"
          ? response.data
          : response?.message) ||
          t("dashboard.paymentHistory.withdrawal.successMessage")
      );
      setCurrentStep(STATUS_STEP);

      // Invalidate queries to refresh balance
      queryClient.invalidateQueries({ queryKey: ["get-all-payments"] });
    } catch (error) {
      const axiosError = error as {
        response?: { data?: { message?: string } };
      };
      const errorMessage =
        axiosError?.response?.data?.message ||
        t("dashboard.paymentHistory.withdrawal.errorMessage");
      setStatusText(errorMessage);
      setCurrentStep(STATUS_STEP);
    }
  };

  const handleClose = () => {
    setAmount("");
    setDisplayAmount("");
    setCurrentStep(REQUEST_STEP);
    setStatusText("");
    onOpenChange(false);
  };

  const errorMessage = getErrorMessage();

  return (
    <Dialog open={open} onOpenChange={handleClose}>
      <DialogContent className="sm:max-w-[500px]">
        {currentStep === REQUEST_STEP ? (
          <>
            <DialogHeader>
              <DialogTitle>
                {t("dashboard.paymentHistory.withdrawal.title")}
              </DialogTitle>
              <DialogDescription>
                {t("dashboard.paymentHistory.withdrawal.description")}
              </DialogDescription>
            </DialogHeader>

            <div className="space-y-4 py-4">
              <div className="space-y-2">
                <div className="flex items-center justify-between p-4 bg-muted rounded-lg">
                  <span className="text-sm font-medium">
                    {t("dashboard.paymentHistory.withdrawableBalance")}
                  </span>
                  <span className="text-lg font-bold">
                    {withdrawableBalance.toLocaleString()}{" "}
                    {t("dashboard.paymentHistory.currency")}
                  </span>
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="amount">
                  {t("dashboard.paymentHistory.withdrawal.amountLabel")}
                </Label>
                <div className="relative">
                  <Input
                    id="amount"
                    type="text"
                    value={displayAmount}
                    onChange={handleAmountChange}
                    placeholder={t(
                      "dashboard.paymentHistory.withdrawal.amountPlaceholder"
                    )}
                  />
                </div>
                {errorMessage && (
                  <p className="text-sm text-destructive">{errorMessage}</p>
                )}
                <p className="text-xs text-muted-foreground">
                  {t("dashboard.paymentHistory.withdrawal.minimumInfo", {
                    minimum: MINIMUM_WITHDRAWAL.toLocaleString(),
                  })}
                </p>
              </div>
            </div>

            <DialogFooter>
              <Button
                variant="outline"
                onClick={handleClose}
                disabled={isPending}
              >
                {t("common.cancel")}
              </Button>
              <Button onClick={handleSubmit} disabled={!canSubmit}>
                {isPending ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    {t("dashboard.paymentHistory.withdrawal.processing")}
                  </>
                ) : (
                  t("dashboard.paymentHistory.withdrawal.submitButton")
                )}
              </Button>
            </DialogFooter>
          </>
        ) : (
          <>
            <DialogHeader>
              <DialogTitle>
                {t("dashboard.paymentHistory.withdrawal.statusTitle")}
              </DialogTitle>
            </DialogHeader>

            <div className="py-6">
              <p className="text-center text-muted-foreground">{statusText}</p>
            </div>

            <DialogFooter>
              <Button onClick={handleClose} className="w-full">
                {t("common.close")}
              </Button>
            </DialogFooter>
          </>
        )}
      </DialogContent>
    </Dialog>
  );
}
