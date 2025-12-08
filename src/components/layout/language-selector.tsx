import { useCallback, useEffect, useMemo, useState } from "react";
import { useTranslation } from "react-i18next";
import { LANGUAGES, LOCALE_MAPPING } from "@/constants/locale";
import { cn } from "@/lib/utils";
import {
	DropdownMenu,
	DropdownMenuContent,
	DropdownMenuGroup,
	DropdownMenuItem,
	DropdownMenuTrigger,
} from "../ui";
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
		return storedLanguage || i18n.language || "en";
	});

	useEffect(() => {
		localStorage.setItem("language", currentLanguage);
		i18n.changeLanguage(currentLanguage);
	}, [currentLanguage, i18n]);

	const handleChangeLanguage = useCallback(
		(value: string) => {
			const language = value || "en";

			if (handleChangeLanguageFunc) {
				handleChangeLanguageFunc(value);
			} else {
				i18n.changeLanguage(language);
				localStorage.setItem("language", language);
			}

			setCurrentLanguage(language);

			const localeCode =
				LOCALE_MAPPING[language as keyof typeof LOCALE_MAPPING] || "en-US";
			localStorage.setItem("languageLocale", localeCode);
		},
		[i18n, handleChangeLanguageFunc],
	);

	const selectedLanguage = useMemo(() => {
		return (
			LANGUAGES.find((lang) => lang.value === currentLanguage) || LANGUAGES[0]
		);
	}, [currentLanguage]);

	console.log("re-render");

	return (
		<DropdownMenu onOpenChange={() => handleChangeLanguage(currentLanguage)}>
			<DropdownMenuTrigger
				asChild
				className={cn(
					"flex h-10 w-10 gap-1 rounded-full cursor-pointer border focus:ring-0 focus:ring-offset-0 items-center justify-center hover:shadow-[0px_0px_5px_5px_hsla(0,0%,0%,0.03)] transition-shadow",
					className,
				)}
			>
				<div className="flex items-center justify-center">
					<FlagComponent
						className="mt-0"
						country={selectedLanguage?.countryCode}
						countryName={selectedLanguage?.label}
					/>
				</div>
			</DropdownMenuTrigger>
			<DropdownMenuContent
				className="min-w-10 rounded-sm border-gray-100"
				align="start"
			>
				<DropdownMenuGroup>
					{LANGUAGES.map((lang) => (
						<DropdownMenuItem
							key={lang.countryCode}
							className={cn(
								"flex w-full focus:text-primary cursor-pointer rounded-sm items-center justify-start outline-none",
								currentLanguage === lang.value ? "text-primary" : "text-black",
							)}
							onClick={() => handleChangeLanguage(lang.value)}
						>
							<div className="flex w-full items-center justify-start gap-2">
								<FlagComponent
									// className="mr-1"
									country={lang.countryCode}
									countryName={lang.label}
								/>
								<p className="text-sm">{t(lang.label)}</p>
							</div>
						</DropdownMenuItem>
					))}
				</DropdownMenuGroup>
			</DropdownMenuContent>
		</DropdownMenu>
	);
};
