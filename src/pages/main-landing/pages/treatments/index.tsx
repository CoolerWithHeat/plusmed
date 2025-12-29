// treatments.tsx (страница)
import { useState } from "react";
import PageWrapper from "@/components/common/page-wrapper";
import { TreatmentsService } from "@/services/treatments";
import AlphabetList from "./_components/alphabet-list";
import TreatmentsList from "./_components/treatments-list";

export default function Treatments() {
  const {
    data: alphabetData,
    isLoading,
    error,
  } = new TreatmentsService().useFetchTreatmentsAlphabetList();

  const [selectedLetter, setSelectedLetter] = useState<string>("all");

  if (isLoading) return <p>Загрузка...</p>;
  if (error) return <p>Ошибка: {(error as Error).message}</p>;
  if (!alphabetData || alphabetData.length === 0) return <p>Алфавита нет</p>;

  return (
    <PageWrapper className="container space-y-4 py-10">
      <AlphabetList
        alphabetData={alphabetData}
        selectedLetter={selectedLetter}
        setSelectedLetter={setSelectedLetter}
      />
      <TreatmentsList selectedLetter={selectedLetter} />
    </PageWrapper>
  );
}
