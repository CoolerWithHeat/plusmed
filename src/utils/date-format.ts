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

/**
 * Parses a date string from DD.MM.YYYY format to Date object
 * @param dateString Date string in DD.MM.YYYY format (e.g., "31.08.2026")
 * @returns Date object or null if invalid
 */
export function parseDDMMYYYY(dateString: string): Date | null {
	if (!dateString || typeof dateString !== "string") return null;

	const parts = dateString.split(".");
	if (parts.length !== 3) return null;

	const day = Number.parseInt(parts[0], 10);
	const month = Number.parseInt(parts[1], 10);
	const year = Number.parseInt(parts[2], 10);

	if (Number.isNaN(day) || Number.isNaN(month) || Number.isNaN(year)) {
		return null;
	}

	// Month is 0-indexed in JavaScript Date
	const date = new Date(year, month - 1, day);

	// Validate the date is actually valid
	if (!isValidDate(date)) return null;

	return date;
}

/**
 * Formats a Date to ISO 8601 format without milliseconds and timezone
 * Backend expects format like: "2026-01-10T09:43:24"
 * @param date Date object or string
 * @returns ISO formatted string without .000Z suffix
 */
export function toIsoWithoutMs(date: Date | string): string {
	const d = typeof date === "string" ? new Date(date) : date;

	if (!isValidDate(d)) {
		throw new Error("Invalid date");
	}

	// Format: yyyy-MM-ddTHH:mm:ss
	return format(d, "yyyy-MM-dd'T'HH:mm:ss");
}

