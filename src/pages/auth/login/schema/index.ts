import type { TFunction } from "i18next";
import { isValidPhoneNumber } from "react-phone-number-input";
import { z } from "zod";
import { GlobalRoleEnum } from "../../../../enums/roles";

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

export const adminAuthSchema = (t: TFunction) => {
	return z.object({
		mobileNumber: z
			.string({ error: t("auth.validators.requiredPhone") })
			.refine((data) => isValidPhoneNumber(data), {
				message: `${t("auth.validators.requiredPhone")}`,
			}),

		password: z.string().min(6, t("auth.validators.minLength", { min: 6 })),

		role: z.enum(Object.values(GlobalRoleEnum), {
			error: t("auth.validators.requiredRole"),
		}),
	});
};

export type AdminAuthSchemaType = z.infer<ReturnType<typeof adminAuthSchema>>;
