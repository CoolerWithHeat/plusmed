/** @format */

import { z } from "zod";

export const specialistsSchema = z.object({
	profession: z.string().optional(),
	experience: z.string().optional(),
  date: z.date().optional(),


  sort: z.enum(['1', '2', '3', '4']).optional(),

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

export type ISpecialistsSchema = z.infer<typeof specialistsSchema>;
