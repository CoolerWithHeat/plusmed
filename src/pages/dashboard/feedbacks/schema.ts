import { z } from "zod";

export const feedbacksSchema = z.object({
    isPublic: z.boolean().optional(),
    rating: z
        .number()
        .min(0, "Rating cannot be negative")
        .max(5, "Rating cannot be more than 5")
        .optional(),
});

export type IFeedbacksSchema = z.infer<typeof feedbacksSchema>;
