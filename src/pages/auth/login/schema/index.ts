import type { TFunction } from "i18next";
import { isValidPhoneNumber } from "react-phone-number-input";
import { z } from "zod";

export function loginSchema(t: TFunction) {
    return z.object({
       mobileNumber: z
			.string({ error: t('Telefon raqam kiritilmadi') })
			.refine((data) => isValidPhoneNumber(data), {
				message: t("Telefon raqam noto'g'ri"),
			}),
    });
}

export type LoginSchemaType = z.infer<ReturnType<typeof loginSchema>>;
