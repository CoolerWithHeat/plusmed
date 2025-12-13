import { useQueryClient } from "@tanstack/react-query";
import { useCallback, useEffect, useMemo, useState } from "react";
import { useTranslation } from "react-i18next";
import { LANGUAGES } from "@/constants/locale";
import { cn } from "@/lib/utils";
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

	const queryClient = useQueryClient();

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
			queryClient.invalidateQueries(); // Refetch all queries
		},
		[i18n, handleChangeLanguageFunc],
	);

	const selectedLanguage = useMemo(() => {
		return (
			LANGUAGES.find((lang) => lang.value === currentLanguage) || LANGUAGES[0]
		);
	}, [currentLanguage]);

	return (
		<DropdownMenu onOpenChange={() => handleChangeLanguage(currentLanguage)}>
			<DropdownMenuTrigger
				asChild
				className={cn(
					`flex gap-1 w-12 h-8 rounded-md cursor-pointer focus:ring-0 focus:ring-offset-0 
     items-center justify-center border border-gray-50
     transition-all duration-200 ease-in-out
     hover:bg-primary/50`,
					className,
				)}
			>
				<div className="flex items-center justify-center">
					<FlagComponent
						className="w-7 h-7 rounded-lg"
						country={selectedLanguage?.countryCode}
						countryName={selectedLanguage?.label}
					/>
				</div>
			</DropdownMenuTrigger>
			<DropdownMenuContent
				className="min-w-10 rounded-sm border-gray-100"
				align="center"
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
								<p className="text-sm">{t(lang.label)}</p>
							</div>
						</DropdownMenuItem>
					))}
				</DropdownMenuGroup>
			</DropdownMenuContent>
		</DropdownMenu>
	);
};
