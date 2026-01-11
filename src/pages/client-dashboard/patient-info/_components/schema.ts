import type { TFunction } from "i18next";
import { z } from "zod";
import { DurationTypeEnum } from "../prescription-schema";

export const PrescriptionSchema = (t: TFunction) =>
	z.object({
		documentName: z
			.string({
				error: t("dashboard.prescriptions.errors.document-name-required"),
			})
			.min(1, {
				error: t("dashboard.prescriptions.errors.document-name-required"),
			}),
		file: z.custom<File>((value) => value instanceof File, {
			error: t("File is required"),
		}),
		duration: z
			.string()
			.refine((val) => val === "" || (Number(val) >= 0 && Number(val) <= 30), {
				message:
					t("dashboard.prescriptions.errors.duration-range") ||
					"Duration must be between 0 and 30 days",
			}),
		durationType: z.enum([DurationTypeEnum.Day]), // Only allow day
	});

export type IPrescriptionSchema = z.infer<
	ReturnType<typeof PrescriptionSchema>
>;
