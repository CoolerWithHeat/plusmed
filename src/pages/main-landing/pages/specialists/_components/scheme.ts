/** @format */

import { z } from "zod";

export const RefinerDrawerSchema = z.object({
  area: z.string().optional(),
  profession: z.string().optional(),
  experience: z.string().optional(),

  priceFrom: z
    .string()
    .optional()
    .refine(
      (val) => !val || !Number.isNaN(Number(val.replace(/,/g, ""))),
      "price from insert valid number"
    ),

  priceTo: z
    .string()
    .optional()
    .refine(
      (val) => !val || !Number.isNaN(Number(val.replace(/,/g, ""))),
      "price to insert valid number"
    ),

  consultation: z.string().optional(),

  rating: z
    .number()
    .min(0, "Rating cannot be negative")
    .max(5, "Rating cannot be more than 5")
    .optional(),
});

export type RefinerDrawerValues = z.infer<typeof RefinerDrawerSchema>;
