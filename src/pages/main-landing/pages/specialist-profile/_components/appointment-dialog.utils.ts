import type { TFunction } from "i18next";
import { TIME_SLOT_INTERVAL_MINUTES } from "./appointment-dialog.constants";

const MONTH_KEYS = [
	"jan",
	"feb",
	"mar",
	"apr",
	"may",
	"jun",
	"jul",
	"aug",
	"sep",
	"oct",
	"nov",
	"dec",
] as const;

const DAY_KEYS = ["sun", "mon", "tue", "wed", "thu", "fri", "sat"] as const;

/**
 * Formats a date to abbreviated month (localized)
 * @param date - Date object to format
 * @param t - i18next translation function
 * @returns Month abbreviation (e.g., "Yan", "Jan", "Янв")
 */
export const formatMonthShort = (date: Date, t: TFunction): string => {
	const monthKey = MONTH_KEYS[date.getMonth()];
	return t(`common.months.${monthKey}`);
};

/**
 * Formats a date to abbreviated day of week (localized)
 * @param date - Date object to format
 * @param t - i18next translation function
 * @returns Day abbreviation (e.g., "Yak", "Sun", "Вс")
 */
export const formatDayShort = (date: Date, t: TFunction): string => {
	const dayKey = DAY_KEYS[date.getDay()];
	return t(`common.days.${dayKey}`);
};

/**
 * Checks if two dates represent the same calendar day
 * @param date1 - First date to compare
 * @param date2 - Second date to compare
 * @returns true if dates are on the same day
 */
export const isSameDay = (date1: Date | null, date2: Date): boolean => {
	if (!date1) return false;
	return (
		date1.getDate() === date2.getDate() &&
		date1.getMonth() === date2.getMonth() &&
		date1.getFullYear() === date2.getFullYear()
	);
};

/**
 * Generates time slots for the selected date, filtering past slots for today
 * @param selectedDate - Date to generate time slots for
 * @returns Array of formatted time slot strings (e.g., "09:00 - 09:30")
 */
export const generateTimeSlots = (selectedDate: Date | null): string[] => {
	const slots: string[] = [];
	const now = new Date();
	const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());

	const isToday =
		selectedDate &&
		selectedDate.getDate() === today.getDate() &&
		selectedDate.getMonth() === today.getMonth() &&
		selectedDate.getFullYear() === today.getFullYear();

	const currentHour = now.getHours();
	const currentMinute = now.getMinutes();

	for (let hour = 0; hour < 24; hour++) {
		for (let minute = 0; minute < 60; minute += TIME_SLOT_INTERVAL_MINUTES) {
			if (
				isToday &&
				(hour < currentHour || (hour === currentHour && minute <= currentMinute))
			) {
				continue;
			}

			const startHour = hour.toString().padStart(2, "0");
			const startMinute = minute.toString().padStart(2, "0");
			const endMinute = (minute + TIME_SLOT_INTERVAL_MINUTES)
				.toString()
				.padStart(2, "0");
			const endHour =
				minute === 30 ? (hour + 1).toString().padStart(2, "0") : startHour;

			slots.push(`${startHour}:${startMinute} - ${endHour}:${endMinute}`);
		}
	}

	return slots;
};

/**
 * Generates available dates for the current and next month, excluding past dates
 * @param referenceDate - Reference date (defaults to current date if null)
 * @returns Array of available Date objects
 */
export const generateAvailableDates = (referenceDate?: Date | null): Date[] => {
	const dates: Date[] = [];
	const reference = referenceDate || new Date();
	const year = reference.getFullYear();
	const month = reference.getMonth();

	const lastDay = new Date(year, month + 1, 0);
	const today = new Date();
	today.setHours(0, 0, 0, 0);

	for (let day = 1; day <= lastDay.getDate(); day++) {
		const date = new Date(year, month, day);
		if (date >= today) {
			dates.push(date);
		}
	}

	if (dates.length === 0) {
		const nextMonth = month + 1;
		const nextYear = nextMonth > 11 ? year + 1 : year;
		const actualNextMonth = nextMonth > 11 ? 0 : nextMonth;
		const nextMonthLastDay = new Date(nextYear, actualNextMonth + 1, 0);

		for (let day = 1; day <= nextMonthLastDay.getDate(); day++) {
			dates.push(new Date(nextYear, actualNextMonth, day));
		}
	}

	return dates;
};
