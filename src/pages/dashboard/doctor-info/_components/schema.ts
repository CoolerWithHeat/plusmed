import type { TFunction } from "i18next";
import { z } from "zod";

export const DocumentSchema = (t: TFunction) => z.object({
  name: z
    .string(),
  file: z.file().refine((val) => !val, { message:t( "File is required!") }),
})

export type IDocumentSchema = z.infer<ReturnType<typeof DocumentSchema>>;
