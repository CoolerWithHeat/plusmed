import type { TFunction } from "i18next";
import { z } from "zod";

export const healthFormSchema = (t: TFunction) => z.object({
	height: z
		.number()
		.min(1, t("validation.required"))
		.optional(),

	weight: z
		.number()
		.min(1, t("validation.required"))
		.optional(),

	heartRate: z
		.number()
		.min(1, t("validation.required"))
		.optional(),

	bloodPressure: z
		.string()
		.min(1, t("validation.required"))
		.optional(),
});

export type HealthFormValues = z.infer<ReturnType<typeof healthFormSchema>>;