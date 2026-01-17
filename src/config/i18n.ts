import i18n from "i18next";
import { initReactI18next } from "react-i18next";

import enTranslation from "../locales/en-US/translation.json";
import ruTranslation from "../locales/ru-RU/translation.json";
import uzTranslation from "../locales/uz-UZ/translation.json";

import seoMetaUZ from "../locales/seo-meta/uz-UZ.json";
import seoMetaRU from "../locales/seo-meta/ru-RU.json";
import seoMetaEN from "../locales/seo-meta/en-US.json";

import { i18nConfig } from "./i18n-config";

// the translations
// (tip move them in a JSON file and import them,
// or even better, manage them separated from your code: https://react.i18next.com/guides/multiple-translation-files)
const resources = {
	"uz-UZ": { translation: uzTranslation, seo: seoMetaUZ },
	"ru-RU": { translation: ruTranslation, seo: seoMetaRU },
	"en-US": { translation: enTranslation, seo: seoMetaEN },
};

// Get language from localStorage or use default
const getInitialLanguage = () => {
	if (typeof window !== "undefined") {
		const storedLanguage = localStorage.getItem("language");
		if (storedLanguage && resources[storedLanguage as keyof typeof resources]) {
			return storedLanguage;
		}
	}
	return i18nConfig.defaultLocale;
};

i18n
	.use(initReactI18next) // passes i18n down to react-i18next
	.init({
		resources,
		lng: getInitialLanguage(), // language to use, more information here: https://www.i18next.com/overview/configuration-options#languages-namespaces-resources
		// you can use the i18n.changeLanguage function to change the language manually: https://www.i18next.com/overview/api#changelanguage
		// if you're using a language detector, do not define the lng option
		interpolation: {
			escapeValue: false, // react already safes from xss
		},
		defaultNS: "translation",
		fallbackNS: "translation",
		ns: ["translation", "seo"],
	});

export default i18n;
