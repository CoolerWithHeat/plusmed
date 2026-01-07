import { useState } from "react";
import PageWrapper from "@/components/common/page-wrapper";
import AlphabetList from "./_components/alphabet-list";
import SymptomsBlock from "./_components/symptom-blocks";

export default function Symptoms() {
  const [selectedSymbol, setSelectedSymbol] = useState<string>("all");
  const [showAll, setShowAll] = useState<boolean>(false);

  return (
    <PageWrapper className="container mx-auto space-y-4 py-10 mb-20">
      <AlphabetList
        setSelectedSymbol={setSelectedSymbol}
        selectedSymbol={selectedSymbol as string}
        setShowAll={() => setShowAll(true)}
        showAll={showAll}
      />
      <SymptomsBlock
        selectedSymbol={selectedSymbol as string}
        showAll={showAll}
      />
    </PageWrapper>
  );
}
