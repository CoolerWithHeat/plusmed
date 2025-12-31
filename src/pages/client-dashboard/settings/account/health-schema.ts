import { z } from "zod";

export const healthFormSchema = z.object({
	height: z
		.string()
		.regex(/^\d+\s*(sm|cm)?$/, "Invalid height format")
		.optional(),

	weight: z
		.string()
		.regex(/^\d+\s*(kg|lb)?$/, "Invalid weight format")
		.optional(),

	heartRate: z
		.string()
		.regex(/^\d+\s*(p\/m|bpm)?$/, "Invalid heart rate format")
		.optional(),

	bloodPressure: z
		.string()
		.regex(/^\d+\/\d+$/, "Invalid blood pressure format")
		.optional(),
});

export type HealthFormValues = z.infer<typeof healthFormSchema>;
