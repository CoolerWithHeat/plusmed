const locales = ["uz-UZ", "ru-RU", "en-US"];
const defaultLocale: ILocales = "uz-UZ";

export const i18nConfig = {
	defaultLocale,
	locales,
};

export type ILocales = (typeof locales)[number];

export const localeMap = {
	"uz-UZ": "uz",
	"ru-RU": "ru",
	"en-US": "en",
};
