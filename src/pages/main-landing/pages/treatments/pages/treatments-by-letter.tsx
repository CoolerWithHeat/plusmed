import { useState } from "react";
import { useTranslation } from "react-i18next";
import { useParams } from "react-router-dom";
import PageWrapper from "@/components/common/page-wrapper";
import { FullScreenLoader } from "@/components/loader";
import { TreatmentsService } from "@/services/treatments";
import AlphabetList from "../_components/alphabet-list";
import TreatmentsByAlphabetList from "../_components/treatments-by-alphabet-list";

const treatmentsService = new TreatmentsService();

export default function TreatmentByLetter() {
	const { t } = useTranslation();
	const params = useParams<{ letter: string }>();
	const letter = params.letter?.toUpperCase() || "";

	const [selectedLetter, setSelectedLetter] = useState<string>(letter);

	const { data: treatments, isLoading } =
		treatmentsService.useFetchTreatmentsByAlphabet({
			alphabet: letter,
		});

	return (
		<PageWrapper className="container mx-auto space-y-4 py-8">
			<AlphabetList
				setSelectedLetter={setSelectedLetter}
				selectedLetter={selectedLetter}
			/>

			<div className="space-y-4">
				<h1 className="text-2xl font-bold">
					{t("landing-parts.treatment.treatment-on-letter") || " на букву"} &quot;
					{letter}&quot;
				</h1>

				{isLoading && <FullScreenLoader />}

				{!isLoading && treatments && treatments.length > 0 && (
					<TreatmentsByAlphabetList treatments={treatments} />
				)}

				{!isLoading && (!treatments || treatments.length === 0) && (
					<p className="text-gray-500 text-center py-8">
						{t("landing-parts.treatment.no-treatments-found") || " не найдены"}
					</p>
				)}
			</div>
		</PageWrapper>
	);
}
