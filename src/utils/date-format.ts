import { format, type Locale } from "date-fns";

export const mainDateFormatPrefix = "dd.MM.yyyy";
const mainDateFormatPrefixWithTime = "dd.MM.yyyy HH:mm";

export const isValidDate = (date: unknown): date is Date => {
	return (
		date instanceof Date &&
		Object.prototype.toString.call(date) === "[object Date]" &&
		!Number.isNaN(date.getTime()) &&
		date.getTime() !== 0
	);
};

export function formatDateLocal(dateInput: string | Date): string {
	if (!dateInput) return "";

	const date = dateInput instanceof Date ? dateInput : new Date(dateInput);

	if (!isValidDate(date)) return "";

	return format(date, mainDateFormatPrefix);
}

export function formatDateLocalWithTime24(dateInput: string | Date): string {
	if (!dateInput) return "";

	const date = dateInput instanceof Date ? dateInput : new Date(dateInput);

	if (!isValidDate(date)) return "";

	return format(date, mainDateFormatPrefixWithTime);
}

export function formatLocalizedDate(
	date: string | Date | number,
	locale?: Locale,
) {
	const dateFormat = "MMM d, yyyy";
	const parsedDate =
		typeof date === "string" || typeof date === "number" ? new Date(date) : date;

	return format(parsedDate, dateFormat, { locale });
}

export function formatDateDDMMYYYY(date: string | Date) {
	return format(date, "dd-MM-yyyy");
}

export function formatToYYYYMMDD(date: string | Date): string {
	return format(new Date(date), "yyyy-MM-dd");
}

export const toIso = (d: Date | string) =>
  typeof d === "string" ? new Date(d).toISOString() : d.toISOString();

