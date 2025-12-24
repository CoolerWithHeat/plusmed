import type { TFunction } from "i18next";
import { z } from "zod";

export enum paymentMethods {
	payme = "payme",
	click = "click",
	uzum = "uzum",
	visa = "visa",
	coupon = "coupon",
	cash = "cash",
}

export const topUpFormSchema = (t: TFunction) =>
	z.object({
		amount: z.number(),
		paymentMethod: z.nativeEnum(paymentMethods, {
			error: t("Please select a payment method"),
		}),
	});

export type TopUpFormData = z.infer<ReturnType<typeof topUpFormSchema>>;
