import { zodResolver } from "@hookform/resolvers/zod";
import { Loader2, Ticket } from "lucide-react";
import { useForm } from "react-hook-form";
import { useTranslation } from "react-i18next";
import { toast } from "sonner";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";
import { apiConfig } from "@/services/axios";

const couponSchema = (t: (key: string) => string) =>
  z.object({
    series: z
      .string()
      .min(1, t("payment.coupon.errors.required"))
      .regex(/^[A-Z0-9]+$/i, t("payment.coupon.errors.invalidFormat")),
  });

type CouponFormData = z.infer<ReturnType<typeof couponSchema>>;

interface CouponPaymentDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onSuccess?: () => void;
}

export function CouponPaymentDialog({
  open,
  onOpenChange,
  onSuccess,
}: CouponPaymentDialogProps) {
  const { t } = useTranslation();

  const form = useForm<CouponFormData>({
    resolver: zodResolver(couponSchema(t)),
    defaultValues: {
      series: "",
    },
  });

  const handleSubmit = async (data: CouponFormData) => {
    try {
      await apiConfig.post("/couponSeries/usedCoupon", {
        series: data.series.toUpperCase(),
      });
      toast.success(
        t("payment.coupon.success") || "Coupon applied successfully!"
      );
      onSuccess?.();
      handleClose();
    } catch (error: unknown) {
      const errorMessage =
        error instanceof Error
          ? error.message
          : t("payment.coupon.errors.failed") ||
            "Invalid coupon or already used";
      toast.error(errorMessage);
    }
  };

  const handleClose = () => {
    if (!form.formState.isSubmitting) {
      onOpenChange(false);
      form.reset();
    }
  };

  return (
    <Dialog open={open} onOpenChange={handleClose}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <Ticket className="w-5 h-5" />
            {t("payment.coupon.title") || "Apply Coupon"}
          </DialogTitle>
          <DialogDescription>
            {t("payment.coupon.description") ||
              "Enter your coupon code to add balance to your account"}
          </DialogDescription>
        </DialogHeader>

        <Form {...form}>
          <form
            onSubmit={form.handleSubmit(handleSubmit)}
            className="space-y-4"
          >
            <FormField
              control={form.control}
              name="series"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>
                    {t("payment.coupon.serialNumber") || "Coupon Serial Number"}
                  </FormLabel>
                  <FormControl>
                    <Input
                      {...field}
                      placeholder="AAA12345678"
                      className="uppercase"
                      maxLength={20}
                      disabled={form.formState.isSubmitting}
                      onChange={(e) =>
                        field.onChange(e.target.value.toUpperCase())
                      }
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <Button
              type="submit"
              disabled={!form.formState.isValid || form.formState.isSubmitting}
              className={cn(
                "w-full h-12 font-semibold",
                form.formState.isValid && !form.formState.isSubmitting
                  ? "bg-primary hover:bg-primary"
                  : "bg-gray-400 cursor-not-allowed"
              )}
            >
              {form.formState.isSubmitting ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  {t("common.processing")}
                </>
              ) : (
                t("payment.coupon.apply") || "Apply Coupon"
              )}
            </Button>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  );
}
