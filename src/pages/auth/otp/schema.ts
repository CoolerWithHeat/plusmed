import type { TFunction } from "i18next";
import { z } from "zod";

export function verifyOtpSchema(t: TFunction) {
	return z.object({
		otp: z
			.string({ error: t("auth.otp_schema.require_otp") })
			.min(4, t("auth.otp_schema.otp_min_length")),
	});
}

export type IOtpValidationSchema = z.infer<ReturnType<typeof verifyOtpSchema>>;