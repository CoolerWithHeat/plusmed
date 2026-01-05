import { ChevronUp } from "lucide-react";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import { Link } from "react-router-dom";
import {
	Tooltip,
	TooltipContent,
	TooltipTrigger,
} from "@/components/ui/tooltip";
<<<<<<< HEAD
import { TreatmentsService } from "@/services/treatments";
=======
import { TreatmentsService, type TreatmentLink } from "@/services/treatments";
import { ChevronUp } from "lucide-react";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import { Link } from "react-router-dom";
>>>>>>> d0caee3462b6d1bdfe3d5d0f6e8944ac1202644b

interface TreatmentListProps {
	selectedLetter: string;
}

const { useFetchTreatmentsList } = new TreatmentsService();

const VISIBLE_LINKS_COUNT = 8;

export default function TreatmentsList({ selectedLetter }: TreatmentListProps) {
	const { data: treatments, isLoading, error } = useFetchTreatmentsList();
	const { t } = useTranslation();

	const [expandedLetter, setExpandedLetter] = useState<string | null>(null);

	if (isLoading) return <p>{t("landing-parts.treatment.loading") || "Загрузка..."}</p>;
	if (error) return <p>{t("landing-parts.treatment.error") || "Ошибка"}: {(error as Error).message}</p>;
	if (!treatments || treatments.length === 0) return <p>{t("landing-parts.treatment.noTreatments") || "Лечений нет"}</p>;

	const filteredTreatments =
		selectedLetter === "all"
			? treatments
			: treatments.filter((item) => item.letter === selectedLetter);

	// When a single letter is selected, show only that treatment's links
	if (selectedLetter !== "all" && selectedLetter.length === 1) {
		// Find the specific treatment for this letter
		const treatmentForLetter = treatments.find(
			(treatment) => treatment.letter === selectedLetter,
		);

		if (!treatmentForLetter) {
			return <p>{t("landing-parts.treatment.no-data-for-letter") || "Нет данных для буквы"} {selectedLetter}</p>;
		}

		const links = treatmentForLetter.links || [];

		return (
			<div className="">
				<h4 className="font-semibold text-lg mb-2">{selectedLetter}</h4>

				<ul className="space-y-1 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
					{links.length > 0 ? (
						links.map((link: TreatmentLink) => (
							<li key={link.slug} className="text-blue-500 text-base hover:underline">
<<<<<<< HEAD
								<Link to={`/treatments/${link.slug}`}>{link.title}</Link>
=======
								<Link to={`/treatments/${link.slug}`}>
									{link.label || link.title}
								</Link>
>>>>>>> d0caee3462b6d1bdfe3d5d0f6e8944ac1202644b
							</li>
						))
					) : (
						<li>{t("landing-parts.treatment.no-links") || "Нет ссылок"}</li>
					)}
				</ul>
			</div>
		);
	}

	return (
		<div className="space-y-6">
			<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
				{filteredTreatments.map((treatment) => {
					const links = treatment.links || [];
					const isExpanded = expandedLetter === treatment.letter;

					const visibleLinks = isExpanded
						? links
						: links.slice(0, VISIBLE_LINKS_COUNT);

					const hiddenCount = links.length - VISIBLE_LINKS_COUNT;

					return (
						<div key={treatment.letter}>
							<div className="flex justify-between mr-4">
								<h4 className="font-semibold text-lg">{treatment.letter}</h4>
								{links.length > VISIBLE_LINKS_COUNT && (
									<div className="text-base font-semibold mt-1">
										{isExpanded ? (
											<Tooltip>
												<TooltipTrigger asChild>
													<button
														type="button"
														className="ml-2"
														onClick={() =>
															setExpandedLetter(isExpanded ? null : treatment.letter)
														}
													>
														<ChevronUp className="text-primary" />
													</button>
												</TooltipTrigger>
												<TooltipContent>
													<p> {t("landing-parts.treatment.close-button") || "Скрыть"}</p>
												</TooltipContent>
											</Tooltip>
										) : (
											<Tooltip>
												<TooltipTrigger asChild>
													<button
														type="button"
														className="flex gap-1 ml-2"
														onClick={() =>
															setExpandedLetter(isExpanded ? null : treatment.letter)
														}
													>
														<ChevronUp className="" /> ({hiddenCount})
													</button>
												</TooltipTrigger>
												<TooltipContent>
													<p> {t("landing-parts.treatment.open-button") || "Показать больше"}</p>
												</TooltipContent>
											</Tooltip>
										)}
									</div>
								)}
							</div>

							<ul className="space-y-1">
								{visibleLinks.map((link: TreatmentLink) => (
									<li key={link.slug}>
										<Link
											to={`/treatments/${link.slug}`}
											className="text-blue-500 text-base hover:underline"
										>
											{link.label || link.title}
										</Link>
									</li>
								))}
							</ul>
						</div>
					);
				})}
			</div>
		</div>
	);
}
