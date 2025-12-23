import { z } from "zod"

export const healthFormSchema = z.object({
  height: z
    .string()
    .min(1, "Height is required")
    .regex(/^\d+\s*(sm|cm)?$/, "Invalid height format"),
  weight: z
    .string()
    .min(1, "Weight is required")
    .regex(/^\d+\s*(kg|lb)?$/, "Invalid weight format"),
  heartRate: z
    .string()
    .min(1, "Heart rate is required")
    .regex(/^\d+\s*(p\/m|bpm)?$/, "Invalid heart rate format"),
  bloodPressure: z.string().min(1, "Blood pressure is required"),
})

export type HealthFormValues = z.infer<typeof healthFormSchema>
