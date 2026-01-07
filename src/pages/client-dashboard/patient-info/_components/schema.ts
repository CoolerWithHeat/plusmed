import type { TFunction } from "i18next";
import { z } from "zod";

export const PrescriptionSchema = (t: TFunction) =>
    z.object({
        documentName: z
            .string({ error: t("Document name is required") })
            .min(1, { error: t("Document name is required") }),
        file: z.custom<File>((value) => value instanceof File, {
            error: t("File is required"),
        }),
    });

export type IPrescriptionSchema = z.infer<ReturnType<typeof PrescriptionSchema>>;
