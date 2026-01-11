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

// Define the Frequency type separately for type safety
export type FrequencyType = "1x" | "2x" | "3x" | "4x" | "5x";

// Define the Unit type separately for type safety
export type UnitType = "mg" | "ml";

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
			.min(1, t("dashboard.prescriptions.errors.duration-required"))
			.refine(
				(value) => {
					const num = Number.parseInt(value, 10);
					return !Number.isNaN(num) && num >= 0 && num <= 30;
				},
				{
					message: t("dashboard.prescriptions.errors.duration-range", {
						min: 0,
						max: 30,
					}),
				},
			),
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

// Export the inferred type
export type PrescriptionFormData = z.infer<
	ReturnType<typeof prescriptionSchema>
>;

// Helper functions for type conversions
export const frequencyHelpers = {
	fromNumber: (num: number | undefined): FrequencyType => {
		switch (num) {
			case 1:
				return "1x";
			case 2:
				return "2x";
			case 3:
				return "3x";
			case 4:
				return "4x";
			case 5:
				return "5x";
			default:
				return "1x";
		}
	},
	toNumber: (freq: FrequencyType): number => {
		switch (freq) {
			case "1x":
				return 1;
			case "2x":
				return 2;
			case "3x":
				return 3;
			case "4x":
				return 4;
			case "5x":
				return 5;
		}
	},
};

export const unitHelpers = {
	safeConvert: (unit: string | undefined): UnitType => {
		return unit === "ml" ? "ml" : "mg";
	},
};

export const normalizeUnit = (unit?: string): "mg" | "ml" | undefined => {
	if (unit === "mg" || unit === "ml") return unit;
	return undefined;
};

// Optional: Create a default values object for form initialization
export const defaultPrescriptionValues: PrescriptionFormData = {
	drugName: "",
	dosage: "",
	unit: "mg",
	frequency: "1x",
	startDate: new Date(),
	duration: "",
	durationType: DurationTypeEnum.Day,
	periodicity: PeriodicityEnum.EveryDay,
	intakeTimes: [],
	additionalNote: "",
};
