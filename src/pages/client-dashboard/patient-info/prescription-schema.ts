import type { TFunction } from "i18next";
import { z } from "zod";

export enum DurationTypeEnum {
	Day = "day",
	Week = "week",
	Month = "month",
	Year = "year",
}

export enum PeriodicityEnum {
	EveryDay = "1",
	EveryOtherDay = "2",
	Every3Days = "3",
}

export function prescriptionSchema(t: TFunction) {
	return z.object({
		drugName: z
			.string()
			.min(1, t("dashboard.prescriptions.errors.drug-name-required")),
		dosage: z
			.string()
			.min(1, t("dashboard.prescriptions.errors.dosage-required")),
		unit: z.enum(["mg", "ml"], {
			message: t("dashboard.prescriptions.errors.unit-required"),
		}),
		frequency: z.enum(["1x", "2x", "3x", "4x", "5x"], {
			message: t("dashboard.prescriptions.errors.frequency-required"),
		}),
		startDate: z.date({
			message: t("dashboard.prescriptions.errors.start-date-required"),
		}),
		duration: z
			.string()
			.min(1, t("dashboard.prescriptions.errors.duration-required")),
		durationType: z.nativeEnum(DurationTypeEnum, {
			message: t("dashboard.prescriptions.errors.duration-type-required"),
		}),
		periodicity: z.nativeEnum(PeriodicityEnum),
		intakeTimes: z
			.array(
				z
					.string()
					.regex(
						/^([0-1]?[0-9]|2[0-3]):[0-5][0-9]$/,
						t("dashboard.prescriptions.errors.invalid-time-format"),
					),
			)
			.min(1, t("dashboard.prescriptions.errors.intake-time-required")),
		additionalNote: z.string().optional(),
	});
}

export type PrescriptionFormData = z.infer<
	ReturnType<typeof prescriptionSchema>
>;
