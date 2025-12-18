import AlphabetList from "../_components/alphabet-list";
import SymptomsBlock from "../_components/symptom-blocks";
import { useState } from "react";

export default function SymptomsDetels() {
  const [selectedSymbol, setSelectedSymbol] = useState<string>("");
    const [showAll, ] = useState(false);

  return (
    <div className="container py-8 space-y-4">
      <AlphabetList
        selectedSymbol={selectedSymbol}
        setSelectedSymbol={setSelectedSymbol}
      />
      {selectedSymbol && <SymptomsBlock selectedSymbol={selectedSymbol} showAll={showAll} />}
    </div>
  );
}

