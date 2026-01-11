import type { TFunction } from "i18next";
import { z } from "zod";

export enum paymentMethods {
	payme = "PAYME",
	click = "CLICK",
	uzum = "UZUM",
	visa = "VISA",
	zoodpay = "ZOODPAY",
	coupon = "COUPON",
	transfer = "TRANSFER",
}

export const MINIMUM_AMOUNT = 49999;
export const topUpFormSchema = (t: TFunction) =>
	z.object({
		amount: z.number().positive(
			t("payment.errors.enterAmount") || "Please enter an amount",
		),
		paymentMethod: z.nativeEnum(paymentMethods, {
			error:
				t("payment.errors.selectPaymentMethod") || "Please select a payment method",
		}),
	});

export type TopUpFormData = z.infer<ReturnType<typeof topUpFormSchema>>;
