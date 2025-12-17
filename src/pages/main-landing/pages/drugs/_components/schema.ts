/** @format */

import { z } from "zod";

export const drugsSchema = z.object({
    filteredBy: z.enum(["alphabet", "popular"]).optional(),
    company: z.string().optional(),
    country: z.string().optional(),
});

export type IDrugsSchema = z.infer<typeof drugsSchema>;
