import { AxiosError } from "axios";
import { useEffect } from "react";
import { useTranslation } from "react-i18next";
import { FullScreenLoader } from "@/components/loader";
import { useLocale } from "@/hooks/use-locale";
import { SymptomsService } from "@/services/symptoms";
import CommonToggle from "./toggle-symptom-item";

interface SymptomBlocksProps {
	selectedSymbol?: string;
	showAll?: boolean;
}

const apiService = new SymptomsService();

export default function SymptomBlocks({
	selectedSymbol,
	showAll,
}: SymptomBlocksProps) {
	const { currentLanguage } = useLocale();
	const {
		data: symptoms,
		isLoading,
		error,
		refetch,
	} = apiService.useFetchSymptomsList();
	const { t } = useTranslation();

	useEffect(() => {
		refetch();
	}, [currentLanguage]);

	if (isLoading) {
		return <FullScreenLoader />;
	}

	if (!symptoms || symptoms.length === 0) {
		return <p>{t("landing-parts.symptom.notSimtoms")}</p>;
	}
	if (error instanceof AxiosError) {
		throw new Error(
			error?.response?.data?.message || t("landing-parts.symptom.error"),
		);
	}

	return (
		<CommonToggle
			list={symptoms}
			selectedSymbol={selectedSymbol}
			showAll={showAll}
		/>
	);
}
