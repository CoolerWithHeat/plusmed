import { AxiosError } from "axios";
import { useTranslation } from "react-i18next";
import { FullScreenLoader } from "@/components/loader";
import { TreatmentsService } from "@/services/treatments";
import CommonToggle from "./toggle-treatment-item";

interface TreatmentBlocksProps {
	selectedLetter?: string;
	showAll?: boolean;
}

const apiService = new TreatmentsService();

export default function TreatmentBlocks({
	selectedLetter,
	showAll,
}: TreatmentBlocksProps) {
	const {
		data: treatments,
		isLoading,
		error,
	} = apiService.useFetchTreatmentsList();
	const { t } = useTranslation();

	if (isLoading) {
		return <FullScreenLoader />;
	}

	if (!treatments) {
		return (
			<p>{t("landing-parts.treatment.noTreatments") || "Нет заболеваний"}</p>
		);
	}

	if (error instanceof AxiosError) {
		throw new Error(
			error?.response?.data?.message ||
				t("landing-parts.treatment.error") ||
				"Ошибка загрузки",
		);
	}

	return (
		<CommonToggle
			list={treatments}
			selectedLetter={selectedLetter}
			showAll={showAll}
		/>
	);
}
