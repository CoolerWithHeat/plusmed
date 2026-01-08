import type { Locale } from "date-fns";
import { enUS } from "date-fns/locale/en-US";
import { ru } from "date-fns/locale/ru";
import { uz } from "date-fns/locale/uz";
import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { i18nConfig } from "@/config/i18n-config";

export function useLocale(): {
	currentLocale: Locale;
	currentLanguage: string;
} {
	const { i18n } = useTranslation();
	const [currentLanguage, setCurrentLanguage] = useState(
		localStorage.getItem("language") || i18n.language,
	);

	useEffect(() => {
		// Get language from storage sources
		const storedLang = localStorage.getItem("language");
		const detectedLang = storedLang || i18n.language;

		// Validate supported languages
		const supportedLanguages = i18nConfig.locales;
		const validatedLang = supportedLanguages.includes(detectedLang)
			? detectedLang
			: "uz-UZ";

		// Sync with i18n if needed
		if (validatedLang !== i18n.language) {
			i18n.changeLanguage(validatedLang);
		}

		// Update storage when language changes
		const handleLanguageChange = (lng: string) => {
			localStorage.setItem("language", lng);
			setCurrentLanguage(lng);
			document.cookie = `NEXT_LOCALE=${lng}; path=/; max-age=31536000; SameSite=Lax`;
		};

		i18n.on("languageChanged", handleLanguageChange);
		return () => {
			i18n.off("languageChanged", handleLanguageChange);
		};
	}, [i18n]);

	const currentLocale =
		currentLanguage === "uz-UZ" ? uz : currentLanguage === "en-US" ? enUS : ru;
	return { currentLocale, currentLanguage };
}
