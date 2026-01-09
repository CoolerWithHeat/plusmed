import { z } from "zod";

export const healthFormSchema = z.object({
	height: z
		.number()
		.min(1, "Required")
		.optional(),

	weight: z
		.number()
		.min(1, "Required")
		.optional(),

	heartRate: z
		.number()
		.min(1, "Required")
		.optional(),

	bloodPressure: z
		.string()
		.min(1, "Required")
		.optional(),
});

export type HealthFormValues = z.infer<typeof healthFormSchema>;
