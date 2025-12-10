import { useCallback, useEffect, useMemo, useState } from "react";
import { useTranslation } from "react-i18next";
import sel from "@/assets/images/language-select.svg";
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

export const LanguageSelector = ({
	className,
	handleChangeLanguageFunc,
}: {
	className?: string;
	handleChangeLanguageFunc?: (value: string) => void;
}) => {
	const { i18n, t } = useTranslation();
	const [open, setOpen] = useState(false);
	const [hover, setHover] = useState(false);

	const [currentLanguage, setCurrentLanguage] = useState(() => {
		const storedLanguage = localStorage.getItem("language");
		return storedLanguage || i18n.language || "en";
	});

	// Show full mode (flag + name + arrow)
	const showFull = hover || open;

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
		},
		[i18n, handleChangeLanguageFunc],
	);

	const selectedLanguage = useMemo(() => {
		return (
			LANGUAGES.find((lang) => lang.value === currentLanguage) || LANGUAGES[0]
		);
	}, [currentLanguage]);

	return (
		<div className={cn("w-28 flex", className)}>
			<DropdownMenu onOpenChange={(state) => setOpen(state)}>
				<DropdownMenuTrigger
					asChild
					onMouseEnter={() => setHover(true)}
					onMouseLeave={() => setHover(false)}
					className={cn("outline-none ", className)}
				>
					<div
						className={cn(
							"flex items-center justify-center rounded-full border px-2 py-1.5 bg-[#F4F4F4] hover:bg-[#E8E8E8] cursor-pointer transition-all duration-300 min-w-9",
							showFull ? "w-24" : "w-9",
						)}
					>
						{/* Compact view – faqat flag */}
						{!showFull && (
							<FlagComponent
								className="w-5 h-5 rounded-md"
								country={selectedLanguage.countryCode}
								countryName={selectedLanguage.label}
							/>
						)}

						{/* Full view – flag + name + arrow */}
						{showFull && (
							<div className="flex items-center gap-2 transition-all duration-300">
								<FlagComponent
									className="w-5 h-5 rounded-md"
									country={selectedLanguage.countryCode}
									countryName={selectedLanguage.label}
								/>
								<p className="text-xs whitespace-nowrap">{t(selectedLanguage.label)}</p>
								<img src={sel} alt="select" className="w-3 h-3" />
							</div>
						)}
					</div>
				</DropdownMenuTrigger>

				<DropdownMenuContent
					className="min-w-10 mt-1 rounded-md border-gray-200"
					align="end"
				>
					<DropdownMenuGroup>
						{LANGUAGES.map((lang) => (
							<DropdownMenuItem
								key={lang.countryCode}
								className={cn(
									"flex w-full cursor-pointer rounded-sm items-center gap-2 outline-none transition-all",
									currentLanguage === lang.value
										? "text-primary bg-accent"
										: "text-black",
								)}
								onClick={() => handleChangeLanguage(lang.value)}
							>
								<FlagComponent country={lang.countryCode} countryName={lang.label} />
								<p className="text-sm">{t(lang.label)}</p>
							</DropdownMenuItem>
						))}
					</DropdownMenuGroup>
				</DropdownMenuContent>
			</DropdownMenu>
		</div>
	);
};
