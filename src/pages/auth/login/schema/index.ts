import type { TFunction } from "i18next";
import { isValidPhoneNumber } from "react-phone-number-input";
import { z } from "zod";

export function authSchema(t: TFunction) {
	return z.object({
		mobileNumber: z
			.string({ error: t("auth.validators.requiredPhone") })
			.refine((data) => isValidPhoneNumber(data), {
				message: `${t("auth.validators.requiredPhone")}`,
			}),
	});
}

export type AuthSchemaType = z.infer<ReturnType<typeof authSchema>>;
