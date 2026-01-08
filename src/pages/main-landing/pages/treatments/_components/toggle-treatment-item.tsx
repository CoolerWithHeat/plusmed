import {
	Tooltip,
	TooltipContent,
	TooltipTrigger,
} from "@radix-ui/react-tooltip";
import { ChevronDown, ChevronUp } from "lucide-react";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import { Link } from "react-router-dom";
import type { TreatmentLink, TreatmentsList } from "@/services/treatments";

interface CommonToggleProps {
	list: TreatmentsList[];
	selectedLetter?: string;
	showAll?: boolean;
	setShowAll?: () => void;
}

const VISIBLE_LINKS_COUNT = 8;

export default function CommonToggle({
	list,
	selectedLetter,
	showAll,
}: CommonToggleProps) {
	const [expandedByLetter, setExpandedByLetter] = useState<
		Record<string, boolean>
	>({});
	const { t } = useTranslation();

	const toggleByLetter = (letter: string) => {
		setExpandedByLetter((prev) => ({
			...prev,
			[letter]: !prev[letter],
		}));
	};

	const currentLetter = selectedLetter
		? list?.find((item) => item?.letter === selectedLetter)
		: null;

	if (currentLetter) {
		return (
			<div className="flex flex-col gap-2">
				<h5 className="text-lg font-semibold">{currentLetter.letter}</h5>
				<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-2">
					{currentLetter?.links?.map((link: TreatmentLink) => (
						<Link
							key={link.slug}
							to={`/treatments/${link.slug}`}
							className="text-blue-600 hover:underline"
						>
							{link.label || link.title}
						</Link>
					))}
				</div>
			</div>
		);
	}

	const renderLinks = (item: TreatmentsList) => {
		if (showAll) return item.links || [];

		const isExpanded = expandedByLetter[item.letter] ?? false;
		const links = item.links || [];
		return isExpanded ? links : links.slice(0, VISIBLE_LINKS_COUNT);
	};

	if (selectedLetter === "all") {
		return (
			<div>
				<ul className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
					{list?.map((item) => {
						const links = item.links || [];
						return (
							<li key={item.letter} className="flex flex-col gap-2">
								<div className="flex justify-between items-center">
									<h5 className="text-lg font-semibold">{item.letter}</h5>
									{!(expandedByLetter[item.letter] ?? false) &&
										links.length > VISIBLE_LINKS_COUNT && (
											<div className="flex items-center gap-1 text-base font-semibold mr-6">
												<Tooltip>
													<TooltipTrigger asChild>
														<button
															type="button"
															className="ml-2 hover:opacity-70 transition-opacity"
															onClick={() => toggleByLetter(item.letter)}
														>
															<ChevronDown className="text-black" />
														</button>
													</TooltipTrigger>
													<TooltipContent>
														<p>
															{t("landing-parts.treatment.open-button") || "Показать больше"}
														</p>
													</TooltipContent>
												</Tooltip>
												<span>({links.length - VISIBLE_LINKS_COUNT})</span>
											</div>
										)}

									{(expandedByLetter[item.letter] ?? false) && (
										<Tooltip>
											<TooltipTrigger asChild>
												<button
													type="button"
													className="ml-2 mr-6 text-red-500 hover:text-red-600 transition-colors"
													onClick={() => toggleByLetter(item.letter)}
												>
													<ChevronUp className="" />
												</button>
											</TooltipTrigger>
											<TooltipContent>
												<p>{t("landing-parts.treatment.close-button") || "Скрыть"}</p>
											</TooltipContent>
										</Tooltip>
									)}
								</div>

								<div className="flex flex-col gap-2">
									{renderLinks(item).map((link: TreatmentLink) => (
										<Link
											key={link.slug}
											to={`/treatments/${link.slug}`}
											className="text-blue-600 hover:underline"
										>
											{link.label || link.title}
										</Link>
									))}
								</div>
							</li>
						);
					})}
				</ul>
			</div>
		);
	}
}
