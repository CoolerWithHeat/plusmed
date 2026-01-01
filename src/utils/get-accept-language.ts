import { type ILocales, i18nConfig } from "@/config/i18n-config";
export const getAcceptLangHeader = () => {
	if (typeof window === "undefined") return "en-US";

	const language = localStorage.getItem("language");
	if (language) return language;

	return "en-US";
};

export const getHeaderLanguage = (): ILocales => {
	const localeMapping = {
		"uz-UZ": "uz",
		"ru-RU": "ru",
		"en-US": "en",
	};

	if (typeof window === "undefined")
		localeMapping[i18nConfig.defaultLocale as keyof typeof localeMapping];

	const language = localStorage.getItem("language");
	if (language) {
		return localeMapping[language as keyof typeof localeMapping];
	}

	return i18nConfig.defaultLocale;
};
