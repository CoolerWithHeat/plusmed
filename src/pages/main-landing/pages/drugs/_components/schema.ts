/** @format */

import { z } from "zod";

export const drugsSchema = z.object({
    sort: z.enum(["1", "2"]).optional(),
    producerCompany: z.string().optional(),
    producerCountry: z.string().optional(),
});

export type IDrugsSchema = z.infer<typeof drugsSchema>;
