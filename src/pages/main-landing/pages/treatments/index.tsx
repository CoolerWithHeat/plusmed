// treatments.tsx (страница)
import { useState } from "react";
import PageWrapper from "@/components/common/page-wrapper";
import AlphabetList from "./_components/alphabet-list";
import TreatmentsList from "./_components/treatments-list";

export default function Treatments() {
  const [selectedLetter, setSelectedLetter] = useState<string>("all");
  const [showAll, setShowAll] = useState<boolean>(false);
  return (
    <PageWrapper className="container space-y-4 py-10 mb-20">
      <AlphabetList
        selectedLetter={selectedLetter}
        setSelectedLetter={setSelectedLetter}
        setShowAll={() => setShowAll(true)}
        showAll={showAll}
      />
      <TreatmentsList selectedLetter={selectedLetter} />
    </PageWrapper>
  );
}
