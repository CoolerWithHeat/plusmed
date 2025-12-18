import { FullScreenLoader } from "@/components/loader";
import { SymptomsService } from "@/services/symptoms";
import CommonToggle from "./toggle-symptom-item";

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

  if (isLoading) {
    return <FullScreenLoader />;
  }

  if (error) {
    return <p>Ошибка при загрузке симптомов</p>;
  }

  if (!symptoms || symptoms.length === 0) {
    return <p>Нет симптомов для этой буквы</p>;
  }

  return (
    <CommonToggle list={symptoms} selectedSymbol={selectedSymbol} showAll={showAll}/>
  );
}
