import { zodResolver } from "@hookform/resolvers/zod";
import { Copy, Loader2, RefreshCw } from "lucide-react";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { useTranslation } from "react-i18next";
import { toast } from "sonner";
import { CouponPaymentDialog } from "@/components/common/coupon-payment-dialog";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent } from "@/components/ui/dialog";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { NumberInput } from "@/components/ui/number-input";
import { cn, formatNumberWithSpace, openLink } from "@/lib/utils";
import { PaymentProvidersService } from "@/services/_authenticated/payments/payment-providers";
import {
  MINIMUM_AMOUNT,
  paymentMethods,
  type TopUpFormData,
  topUpFormSchema,
} from "./payment-schema";

interface PaymentMethodOption {
  id: paymentMethods;
  icon?: string;
  label?: string;
  isIcon?: boolean;
}

const PAYMENT_METHODS: PaymentMethodOption[] = [
  { id: paymentMethods.payme, icon: "/icons/payment-icon/payme.svg" },
  { id: paymentMethods.click, icon: "/icons/payment-icon/click.svg" },
  { id: paymentMethods.uzum, icon: "/icons/payment-icon/uzum.svg" },
  { id: paymentMethods.visa, label: "VISA", isIcon: false },
  { id: paymentMethods.zoodpay, label: "ZoodPay", isIcon: false },
  { id: paymentMethods.coupon, label: "Coupon", isIcon: true },
  { id: paymentMethods.transfer, label: "Transfer", isIcon: true },
];

const BANK_CARDS = [
  { type: "Visa", number: "4108 6001 7517 2840" },
  { type: "UzCard", number: "5614 6816 0837 9834" },
  { type: "Humo", number: "9860 1201 1042 8816" },
];

const CARD_OWNER = "Sharipov Munis";

const QUICK_AMOUNTS = [50000, 70000, 100000, 130000, 150000, 170000, 200000];

interface TopUpDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onSuccess?: () => void;
  className?: string;
  onSubmit?: (data: TopUpFormData) => void;
}

export function TopUpDialog({
  open,
  onOpenChange,
  onSuccess,
  className,
  onSubmit,
}: TopUpDialogProps) {
  const { t } = useTranslation();
  const [isCouponDialogOpen, setIsCouponDialogOpen] = useState(false);
  const paymentService = new PaymentProvidersService();
  const fillBalanceMutation = paymentService.useFillBalance();

  const form = useForm<TopUpFormData>({
    resolver: zodResolver(topUpFormSchema(t)),
    defaultValues: {
      amount: undefined,
      paymentMethod: undefined,
    },
  });

  const handleSubmit = async (data: TopUpFormData) => {
    if (onSubmit) {
      onSubmit(data);
    }

    // Handle coupon payment separately
    if (data.paymentMethod === paymentMethods.coupon) {
      setIsCouponDialogOpen(true);
      return;
    }

    // Handle manual transfer - just show info, don't submit
    if (data.paymentMethod === paymentMethods.transfer) {
      toast.info(
        t("payment.transfer.manualInfo") ||
          "Please transfer the amount manually using the card details above"
      );
      return;
    }

    try {
      // Get current URL for callbacks
      const baseUrl = window.location.origin;
      const callbackUrl = `${baseUrl}/dashboard/payment-callback?status=success`;
      const errorCallbackUrl = `${baseUrl}/dashboard/payment-callback?status=failed`;

      const response = await fillBalanceMutation.mutateAsync({
        providerType: data.paymentMethod,
        amount: data.amount,
        callbackUrl,
        errorCallbackUrl,
      });

      if (response.data) {
        toast.success(t("payment.redirecting"));
        openLink(response.data);
        onOpenChange(false);
      } else {
        toast.error(t("payment.errors.noRedirectUrl"));
      }

      onSuccess?.();
    } catch (error: unknown) {
      const errorMessage =
        error instanceof Error
          ? error.message
          : t("payment.errors.failed") || "Payment failed";
      toast.error(errorMessage);
    }
  };

  const handleClose = () => {
    if (!fillBalanceMutation.isPending) {
      onOpenChange(false);
      form.reset();
    }
  };

  const handleQuickAmountClick = (quickAmount: number) => {
    form.setValue("amount", quickAmount, {
      shouldValidate: true,
    });
  };

  const handlePaymentMethodClick = (methodId: paymentMethods) => {
    form.setValue("paymentMethod", methodId, {
      shouldValidate: true,
    });
  };

  return (
    <Dialog open={open} onOpenChange={handleClose}>
      <DialogContent className={cn("sm:max-w-md", className)}>
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-lg font-bold font-montserrat dark:text-gray-200">
            {t("landing-parts.doctor-profile.top-up-card")}
          </h3>
        </div>

        <Form {...form}>
          <form
            onSubmit={form.handleSubmit(handleSubmit)}
            className="space-y-4"
          >
            {/* Payment Methods */}
            <FormField
              control={form.control}
              name="paymentMethod"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="text-sm font-semibold dark:text-gray-200">
                    {t("landing-parts.doctor-profile.select-payment-method")}
                  </FormLabel>
                  <FormControl>
                    <div className="grid grid-cols-3 gap-3 mt-1">
                      {PAYMENT_METHODS.map((method) => (
                        <PaymentMethodButton
                          key={method.id}
                          method={method}
                          isSelected={field.value === method.id}
                          onClick={() => handlePaymentMethodClick(method.id)}
                        />
                      ))}
                    </div>
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            {/* Bank Transfer Card Details */}
            {form.watch("paymentMethod") === paymentMethods.transfer && (
              <BankTransferDetails t={t} />
            )}

            {/* Amount Input - Hide when Transfer is selected */}
            {form.watch("paymentMethod") !== paymentMethods.transfer && (
              <>
                <FormField
                  control={form.control}
                  name="amount"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-sm font-semibold dark:text-gray-200">
                        {t("landing-parts.doctor-profile.enter-amount")}
                      </FormLabel>
                      <FormControl>
                        <div className="flex flex-col">
                          <NumberInput
                            thousandSeparator=" "
                            value={field.value}
                            onValueChange={(num) => field.onChange(num)}
                            placeholder="0 UZS"
                            suffix="sum"
                            disabled={fillBalanceMutation.isPending}
                          />

                          {/* Info text */}
                          <p className="text-xs text-muted-foreground dark:text-gray-400 mt-2">
                            {t("payment.minimumAmountInfo", {
                              amount: "50,000",
                            }) || "Minimum amount: 50,000 UZS"}
                          </p>

                          {/* Quick Amount Buttons */}
                          <div className="grid grid-cols-4 gap-2 mt-3">
                            {QUICK_AMOUNTS.map((quickAmount) => (
                              <Button
                                key={quickAmount}
                                type="button"
                                variant="ghost"
                                size="sm"
                                disabled={fillBalanceMutation.isPending}
                                onClick={() =>
                                  handleQuickAmountClick(quickAmount)
                                }
                                className={cn(
                                  "h-8 text-xs",
                                  field.value === quickAmount &&
                                    "bg-primary/10 text-primary"
                                )}
                              >
                                {formatNumberWithSpace(quickAmount, "regular")}
                              </Button>
                            ))}
                          </div>
                        </div>
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <Button
                  type="submit"
                  disabled={
                    !form.formState.isValid ||
                    fillBalanceMutation.isPending ||
                    ((form.watch("amount") || 0) <= MINIMUM_AMOUNT &&
                      form.watch("paymentMethod") !== paymentMethods.coupon)
                  }
                  className={cn(
                    "w-full rounded-lg h-12 font-semibold",
                    form.formState.isValid &&
                      !fillBalanceMutation.isPending &&
                      ((form.watch("amount") || 0) > MINIMUM_AMOUNT ||
                        form.watch("paymentMethod") === paymentMethods.coupon)
                      ? "!bg-primary hover:!bg-primary dark:hover:!bg-primary/90 text-white"
                      : "!bg-gray-400 dark:!bg-gray-600 text-white cursor-not-allowed"
                  )}
                >
                  {fillBalanceMutation.isPending ? (
                    <>
                      <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                      {t("common.processing")}
                    </>
                  ) : form.watch("paymentMethod") === paymentMethods.coupon ? (
                    t("payment.coupon.apply") || "Apply Coupon"
                  ) : (
                    t("landing-parts.doctor-profile.top-up")
                  )}
                </Button>
              </>
            )}
          </form>
        </Form>

        {/* Coupon Dialog */}
        <CouponPaymentDialog
          open={isCouponDialogOpen}
          onOpenChange={setIsCouponDialogOpen}
          onSuccess={() => {
            onSuccess?.();
            onOpenChange(false);
          }}
        />
      </DialogContent>
    </Dialog>
  );
}

interface PaymentMethodButtonProps {
  method: PaymentMethodOption;
  isSelected: boolean;
  onClick: () => void;
}

function PaymentMethodButton({
  method,
  isSelected,
  onClick,
}: PaymentMethodButtonProps) {
  return (
    <Button
      type="button"
      variant="outline"
      onClick={onClick}
      className={cn(
        "p-3 h-24 w-full flex items-center justify-center",
        isSelected
          ? "border-primary bg-primary/5 dark:bg-primary/10 ring-2 ring-primary"
          : "bg-gray-50 dark:bg-gray-800 hover:bg-gray-100 dark:hover:bg-gray-700"
      )}
    >
      {method.id === "VISA" ? (
        <div className="flex gap-1 items-center justify-center">
          <img src="/icons/payment-icon/visa.svg" alt="Visa" className="h-6" />
          <img
            src="/icons/payment-icon/master-card.svg"
            alt="Mastercard"
            className="h-6"
          />
        </div>
      ) : method.id === "TRANSFER" ? (
        <div className="text-center text-primary dark:text-primary/90">
          <RefreshCw className="h-6 w-6 mx-auto" />
          <div className="text-[10px] font-medium mt-1">{method.label}</div>
        </div>
      ) : method.isIcon ? (
        <div className="text-center dark:text-gray-200">
          <div className="text-2xl">{method.id === "COUPON" ? "%" : "$"}</div>
          <div className="text-xs">{method.label}</div>
        </div>
      ) : method.label ? (
        <div className="text-center font-semibold text-sm dark:text-gray-200">
          {method.label}
        </div>
      ) : (
        <img
          src={method.icon}
          alt={method.id}
          className="h-12 w-auto object-contain"
        />
      )}
    </Button>
  );
}

interface BankTransferDetailsProps {
  t: (key: string, options?: Record<string, unknown>) => string;
}

function BankTransferDetails({ t }: BankTransferDetailsProps) {
  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text.replace(/\s/g, ""));
    toast.success(t("common.copied") || "Copied to clipboard");
  };

  return (
    <div className="bg-gray-50 dark:bg-gray-800 rounded-lg p-4 space-y-3">
      <p className="text-sm font-medium text-muted-foreground dark:text-gray-400">
        {t("payment.transfer.cardInfo") ||
          "PlusMed trust card numbers for foreigners"}
      </p>

      {BANK_CARDS.map((card) => (
        <div
          key={card.type}
          className="flex items-center justify-between py-2 border-b border-gray-200 dark:border-gray-700 last:border-0"
        >
          <div className="flex items-center gap-2">
            <span className="text-sm font-medium text-muted-foreground dark:text-gray-400 min-w-[60px]">
              {card.type}:
            </span>
            <span className="font-mono font-semibold text-sm dark:text-gray-200">
              {card.number}
            </span>
          </div>
          <Button
            type="button"
            variant="ghost"
            size="sm"
            onClick={() => copyToClipboard(card.number)}
            className="h-8 w-8 p-0"
          >
            <Copy className="h-4 w-4" />
          </Button>
        </div>
      ))}

      <div className="pt-2">
        <span className="text-sm text-muted-foreground dark:text-gray-400">
          {t("payment.transfer.cardOwner") || "Card owner"}:{" "}
        </span>
        <span className="font-semibold text-sm dark:text-gray-200">
          {CARD_OWNER}
        </span>
      </div>
    </div>
  );
}
