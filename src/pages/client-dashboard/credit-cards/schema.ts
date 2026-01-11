import type { TFunction } from "i18next";
import { z } from "zod";

export const createCardFormSchema = (t: TFunction, isDoctor = false) =>
	z
		.object({
			cardName: z
				.string()
				.min(1, t("creditCards.errors.cardNameRequired"))
				.max(20),
			cardNumber: z
				.string()
				.nonempty(t("creditCards.errors.cardNumberRequired"))
				.length(16, t("creditCards.errors.cardNumberInvalid")),
			expiryDate: z.string().length(5, t("creditCards.errors.expiryDateInvalid")),
			mfo: z.string().optional(),
			transitAccount: z.string().optional(),
			isInsurance: z.boolean(),
			insuranceNumber: z.string().optional(),
		})
		.superRefine((data, ctx) => {
			if (data.isInsurance && !data.insuranceNumber?.trim()) {
				ctx.addIssue({
					code: "custom",
					message: t("creditCards.errors.insuranceNumberRequired"),
					path: ["insuranceNumber"],
				});
			}

			if (!data.isInsurance) {
				if (!data.cardName?.trim()) {
					ctx.addIssue({
						code: "custom",
						message: t("creditCards.errors.cardNameRequired"),
						path: ["cardName"],
					});
				}
				if (data.cardNumber?.length !== 16) {
					ctx.addIssue({
						code: "custom",
						message: t("creditCards.errors.cardNumberInvalid"),
						path: ["cardNumber"],
					});
				}

				// Make mfo and transitAccount required for doctors
				if (isDoctor) {
					if (!data.mfo?.trim()) {
						ctx.addIssue({
							code: "custom",
							message: t("creditCards.errors.mfoRequired"),
							path: ["mfo"],
						});
					}
					if (!data.transitAccount?.trim()) {
						ctx.addIssue({
							code: "custom",
							message: t("creditCards.errors.transitAccountRequired"),
							path: ["transitAccount"],
						});
					}
				}
			}
		});

export type CardFormData = z.infer<ReturnType<typeof createCardFormSchema>>;
