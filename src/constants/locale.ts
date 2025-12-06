export const LOCALE_MAPPING = {
	en: 'en-US',
	ru: 'ru-RU',
	uz: 'uz-UZ',
} as const;

export const LANGUAGES = [
	{ value: 'uz-UZ', label: 'UZ', countryCode: 'UZ', flag: '🇺🇿' },
	{ value: 'en-US', label: 'EN', countryCode: 'GB', flag: '🇬🇧' },
	{ value: 'ru-RU', label: 'RU', countryCode: 'RU', flag: '🇷🇺' },
] as const;   