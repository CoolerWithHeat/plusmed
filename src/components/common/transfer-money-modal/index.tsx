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
import { cn, formatNumberWithSpace } from "@/lib/utils";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { useTranslation } from "react-i18next";
import {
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
  { id: paymentMethods.coupon, label: "Coupon", isIcon: true },
  { id: paymentMethods.cash, label: "Cash", isIcon: true },
];

const QUICK_AMOUNTS = [50000, 70000, 100000, 130000, 150000, 170000, 200000];

interface TopUpDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onSubmit?: (data: TopUpFormData) => void; // Updated to use form data
  className?: string;
}

export function TopUpDialog({
  open,
  onOpenChange,
  onSubmit,
  className,
}: TopUpDialogProps) {
  const { t } = useTranslation();

  const form = useForm<TopUpFormData>({
    resolver: zodResolver(topUpFormSchema(t)),
    defaultValues: {
      amount: undefined,
      paymentMethod: undefined,
    },
  });

  const handleSubmit = (data: TopUpFormData) => {
    onSubmit?.(data);
  };

  const handleClose = () => {
    onOpenChange(false);
    form.reset();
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
          <h3 className="text-lg font-bold font-montserrat">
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
                  <FormLabel className="text-sm font-semibold">
                    {t("landing-parts.doctor-profile.select-payment-method")}
                  </FormLabel>
                  <FormControl>
                    <div className="grid grid-cols-4 gap-3 mt-1">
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

            {/* Amount Input */}
            <FormField
              control={form.control}
              name="amount"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="text-sm font-semibold">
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
                      />

                      {/* Quick Amount Buttons */}
                      <div className="grid grid-cols-4 gap-2 mt-3">
                        {QUICK_AMOUNTS.map((quickAmount) => (
                          <Button
                            key={quickAmount}
                            type="button"
                            variant="ghost"
                            onClick={() => handleQuickAmountClick(quickAmount)}
                          >
                            {formatNumberWithSpace(quickAmount, "regular")} sum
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
              disabled={!form.formState.isValid || form.formState.isSubmitting}
              className={cn(
                "w-full rounded-lg h-12 font-semibold",
                form.formState.isValid
                  ? "!bg-primary hover:!bg-primary text-white"
                  : "!bg-gray-400 text-white cursor-not-allowed"
              )}
            >
              {form.formState.isSubmitting
                ? t("common.processing")
                : t("landing-parts.doctor-profile.top-up")}
            </Button>
          </form>
        </Form>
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
        "p-3 h-auto flex items-center justify-center",
        isSelected
          ? "border-primary bg-primary/5 ring-2 ring-primary"
          : "bg-gray-50 hover:bg-gray-100"
      )}
    >
      {method.id === "visa" ? (
        <div className="flex gap-1 items-center justify-center">
          <img
            src="/icons/payment-icon/visa.svg"
            alt="Visa"
            className="w-1/2"
          />
          <img
            src="/icons/payment-icon/master-card.svg"
            alt="Mastercard"
            className="w-1/2"
          />
        </div>
      ) : method.isIcon ? (
        <div className="text-center">
          <div className="text-2xl">{method.id === "coupon" ? "%" : "$"}</div>
          <div className="text-xs">{method.label}</div>
        </div>
      ) : (
        <img src={method.icon} alt={method.id} className="w-full" />
      )}
    </Button>
  );
}
