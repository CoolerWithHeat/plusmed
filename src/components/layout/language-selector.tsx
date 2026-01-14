import { useQueryClient } from "@tanstack/react-query";
import { useCallback, useEffect, useMemo, useState } from "react";
import { useTranslation } from "react-i18next";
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
import { FlagComponent } from "../ui/phone-input";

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
      <DropdownMenuTrigger
        asChild
        className={cn(
          `flex gap-1 w-12 h-8 rounded-md cursor-pointer 
     items-center justify-center border 
     transition-all duration-200 ease-in-out
     hover:bg-primary/10 dark:hover:bg-primary/20
     border-border dark:border-border-dark
     bg-background dark:bg-background-dark
     hover:shadow-sm dark:hover:shadow-md`,
          className
        )}
      >
        <div className="flex items-center justify-center">
          <FlagComponent
            className="w-7 h-7 rounded-lg shadow-sm"
            country={selectedLanguage?.countryCode}
            countryName={selectedLanguage?.label}
          />
        </div>
      </DropdownMenuTrigger>
      <DropdownMenuContent
        className="min-w-24 rounded-md border shadow-lg dark:shadow-xl"
        align="center"
        sideOffset={5}
      >
        <DropdownMenuGroup>
          {LANGUAGES.map((lang) => (
            <DropdownMenuItem
              key={lang.countryCode}
              className={cn(
                "flex w-full focus:text-primary cursor-pointer rounded-sm items-center justify-start outline-none",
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
              <p className="text-sm font-medium">{t(lang.label)}</p>
            </DropdownMenuItem>
          ))}
        </DropdownMenuGroup>
      </DropdownMenuContent>
    </DropdownMenu>
  );
};
