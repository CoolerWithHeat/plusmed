import { useQueryClient } from "@tanstack/react-query";
import { useCallback, useEffect, useMemo, useState } from "react";
import { useTranslation } from "react-i18next";
import LanguageRuSvg from "@/assets/svg/language-ru.svg";
import LanguageUseSvg from "@/assets/svg/language-use.svg";
import LanguageUzbSvg from "@/assets/svg/language-uzb.svg";
import { i18nConfig, localeMap } from "@/config/i18n-config";
import { LANGUAGES } from "@/constants/locale";
import { cn } from "@/lib/utils";
import { SettingsService } from "@/services/_authenticated/settings";
import { getAuthToken } from "@/utils/token-service";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "..";

const languageChangeListeners = new Set<() => void>();

export const useLanguageChange = (callback: () => void) => {
  useEffect(() => {
    languageChangeListeners.add(callback);
    return () => {
      languageChangeListeners.delete(callback);
    };
  }, [callback]);
};

const { useChangeLanguage } = new SettingsService();

const flagMap: Record<string, string> = {
  "uz-UZ": LanguageUzbSvg,
  "en-US": LanguageUseSvg,
  "ru-RU": LanguageRuSvg,
};

export const LanguageSelector = ({
  className,
  handleChangeLanguageFunc,
}: {
  className?: string;
  handleChangeLanguageFunc?: (value: string) => void;
}) => {
  const { i18n, t } = useTranslation();
  const [currentLanguage, setCurrentLanguage] = useState(() => {
    const storedLanguage = localStorage.getItem("language");
    return storedLanguage || i18nConfig.defaultLocale;
  });

  const { mutateAsync } = useChangeLanguage();

  useEffect(() => {
    const langStore = localStorage.getItem("language");
    if (!langStore) {
      localStorage.setItem("language", currentLanguage);
    }
  }, [currentLanguage]);

  const queryClient = useQueryClient();

  useEffect(() => {
    localStorage.setItem("language", currentLanguage);
    i18n.changeLanguage(currentLanguage);
  }, [currentLanguage]);

  const handleChangeLanguage = useCallback(
    (value: "en-US" | "ru-RU" | "uz-UZ") => {
      if (getAuthToken()) {
        mutateAsync({ language: localeMap[value] });
      }

      i18n.changeLanguage(value);
      localStorage.setItem("language", value);

      setCurrentLanguage(value);
      queryClient.refetchQueries();
    },
    [i18n, handleChangeLanguageFunc]
  );

  const selectedLanguage = useMemo(() => {
    return (
      LANGUAGES.find((lang) => lang.value === currentLanguage) || LANGUAGES[0]
    );
  }, [currentLanguage]);

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild className={cn("cursor-pointer", className)}>
        <div className="flex items-center justify-center w-10 h-10 rounded-full bg-gray-100 dark:bg-gray-800 hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors duration-200">
          <div className="flex items-center justify-center w-7 h-7 rounded-full overflow-hidden">
            <img
              src={flagMap[currentLanguage] || flagMap["uz-UZ"]}
              alt={selectedLanguage?.label}
              className="w-full h-full object-cover rounded-full"
            />
          </div>
        </div>
      </DropdownMenuTrigger>
      <DropdownMenuContent
        className="min-w-32 rounded-md border shadow-lg dark:shadow-xl"
        align="center"
        sideOffset={5}
      >
        <DropdownMenuGroup>
          {LANGUAGES.map((lang) => (
            <DropdownMenuItem
              key={lang.countryCode}
              className={cn(
                "flex w-full focus:text-primary cursor-pointer rounded-sm items-center justify-start gap-2 outline-none",
                "px-3 py-2",
                "hover:bg-accent dark:hover:bg-accent-dark",
                "transition-colors duration-150",
                currentLanguage === lang.value
                  ? "text-primary bg-primary/10 dark:bg-primary/20 dark:text-primary-light"
                  : "text-foreground dark:text-foreground-dark",
                "focus:bg-accent dark:focus:bg-accent-dark focus:text-primary dark:focus:text-primary-light"
              )}
              onClick={() => handleChangeLanguage(lang.value)}
            >
              <img
                src={flagMap[lang.value]}
                alt={lang.label}
                className="w-5 h-5 rounded-full object-cover"
              />
              <p className="text-sm font-medium">{t(lang.label)}</p>
            </DropdownMenuItem>
          ))}
        </DropdownMenuGroup>
      </DropdownMenuContent>
    </DropdownMenu>
  );
};
