import type { TFunction } from "i18next";
import { z } from "zod";

export const createCardFormSchema = (t: TFunction) =>
    z
        .object({
            cardName: z
                .string()
                .min(1, t("creditCards.errors.cardNameRequired"))
                .max(20),
            cardNumber: z.string().length(16, t("creditCards.errors.cardNumberInvalid")),
            expiryDate: z.string().length(5, t("creditCards.errors.expiryDateInvalid")),
            mfo: z.string().min(1, t("creditCards.errors.mfoRequired")),
            transitAccount: z.string().optional(),
            isInsurance: z.boolean(),
            insuranceNumber: z.string().optional(),
        })
        .superRefine((data, ctx) => {
            if (data.isInsurance && !data.insuranceNumber?.trim()) {
                ctx.addIssue({
                    code: z.ZodIssueCode.custom,
                    message: t("creditCards.errors.insuranceNumberRequired"),
                    path: ["insuranceNumber"],
                });
            }

            if (!data.isInsurance) {
                if (!data.cardName?.trim()) {
                    ctx.addIssue({
                        code: z.ZodIssueCode.custom,
                        message: t("creditCards.errors.cardNameRequired"),
                        path: ["cardName"],
                    });
                }
                if (data.cardNumber?.length !== 16) {
                    ctx.addIssue({
                        code: z.ZodIssueCode.custom,
                        message: t("creditCards.errors.cardNumberInvalid"),
                        path: ["cardNumber"],
                    });
                }
            }
        });

export type CardFormData = z.infer<ReturnType<typeof createCardFormSchema>>;
