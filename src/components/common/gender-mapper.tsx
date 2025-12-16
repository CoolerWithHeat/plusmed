export type GenderValue = "0" | "1" | 0 | 1;
export type GenderType = "male" | "female";

/**
 * Maps backend gender values to readable gender types
 * @param gender - Backend gender value (1 = male, 0 = female)
 * @returns "male" or "female"
 */
export const mapGender = (
	gender: GenderValue | undefined | null,
): GenderType => {
	if (gender === "1" || gender === 1) {
		return "male";
	}
	if (gender === "0" || gender === 0) {
		return "female";
	}
	return "male";
};

/**
 * Maps gender type back to backend value
 * @param gender - Gender type ("male" or "female")
 * @returns Backend gender value as string
 */
export const mapGenderToBackend = (gender: GenderType): string => {
	return gender === "male" ? "1" : "0";
};
