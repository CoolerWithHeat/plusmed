import { FullScreenLoader } from "@/components/loader";
import { SymptomsService } from "@/services/symptoms";
import CommonToggle from "./toggle-symptom-item";
import { useTranslation } from "react-i18next";
import { AxiosError } from "axios";

interface SymptomBlocksProps {
  selectedSymbol?: string;
  showAll?: boolean
}

const apiService = new SymptomsService();

export default function SymptomBlocks({
  selectedSymbol,
  showAll
}: SymptomBlocksProps) {
  const { data: symptoms, isLoading, error } =
    apiService.useFetchSymptomsList();
    const { t } = useTranslation();
  if (isLoading) {
    return <FullScreenLoader />;
  }


  if (!symptoms || symptoms.length === 0) {
    return <p>{t("landing-parts.symptom.notSimtoms")}</p>;
  }
  if (error instanceof AxiosError) {
throw new Error(error?.response?.data?.message || t("landing-parts.symptom.error"))
  }

  return (
    <CommonToggle list={symptoms} selectedSymbol={selectedSymbol} showAll={showAll}/>
  );
}
