// treatments.tsx (страница)
import { useState } from "react";
import { TreatmentsService } from "@/services/treatments";
import AlphabetList from "./_components/alphabet-list";
import TreatmentsList from "./_components/treatments-list";
import PageWrapper from "@/components/common/page-wrapper";

export default function Treatments() {
  const { data: alphabetData, isLoading, error } =
    new TreatmentsService().useFetchTreatmentsAlphabetList();

  const [selectedLetter, setSelectedLetter] = useState<string>("all");

  if (isLoading) return <p>Загрузка...</p>;
  if (error) return <p>Ошибка: {(error as Error).message}</p>;
  if (!alphabetData || alphabetData.length === 0) return <p>Алфавита нет</p>;

  return (
    <PageWrapper className="container py-8 space-y-4">
      <AlphabetList
        alphabetData={alphabetData}
        selectedLetter={selectedLetter}
        setSelectedLetter={setSelectedLetter}
      />
      <TreatmentsList selectedLetter={selectedLetter} />
    </PageWrapper>
  );
}
