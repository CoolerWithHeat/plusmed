const locales = ["uz-UZ", "ru-RU", "en-US"];
const defaultLocale: ILocales = "ru-RU";

export const i18nConfig = {
	defaultLocale,
	locales,
};

export type ILocales = (typeof locales)[number];
