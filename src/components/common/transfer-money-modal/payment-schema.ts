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

export const MINIMUM_AMOUNT = 49999; // Minimum 50,000 UZS (less than 50k disabled as per doc)

export const topUpFormSchema = (t: TFunction) =>
	z.object({
		amount: z
			.number()
			.min(
				MINIMUM_AMOUNT + 1,
				t("payment.errors.minimumAmount", {
					amount: "50,000",
				}) || "Minimum amount is 50,000 UZS",
			),
		paymentMethod: z.nativeEnum(paymentMethods, {
			error: t("payment.errors.selectPaymentMethod") || "Please select a payment method",
		}),
	});

export type TopUpFormData = z.infer<ReturnType<typeof topUpFormSchema>>;
