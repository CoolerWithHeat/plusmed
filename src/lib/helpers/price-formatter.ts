/**
 * Formats a single consultation fee with proper localization
 * @param fee - The consultation fee amount
 * @param minuteText - Translated text for "minute" from i18n
 * @returns Formatted price string (e.g., "1 minut / 5,000 UZS")
 */
export function formatConsultationPrice(
	fee: number,
	minuteText: string,
): string {
	return `1 ${minuteText} / ${fee.toLocaleString()} UZS`;
}

/**
 * Formats a price range for consultation fees
 * @param minPrice - Minimum price in the range
 * @param maxPrice - Maximum price in the range
 * @param minuteText - Translated text for "minute" from i18n
 * @returns Formatted price range string (e.g., "1 minut / 5,000 - 10,000 UZS")
 */
export function formatConsultationPriceRange(
	minPrice: number,
	maxPrice: number,
	minuteText: string,
): string {
	// If prices are the same, show single price
	if (minPrice === maxPrice) {
		return formatConsultationPrice(minPrice, minuteText);
	}

	// Show range
	return `1 ${minuteText} / ${minPrice.toLocaleString()} - ${maxPrice.toLocaleString()} UZS`;
}

/**
 * Formats a price with currency
 * @param amount - The amount to format
 * @param currency - Currency code (default: "UZS")
 * @returns Formatted price string (e.g., "5,000 UZS")
 */
export function formatPrice(amount: number, currency: string = "UZS"): string {
	return `${amount.toLocaleString()} ${currency}`;
}
