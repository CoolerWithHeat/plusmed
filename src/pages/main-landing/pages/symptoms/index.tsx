import { useState } from "react";
import AlphabetList from "./_components/alphabet-list";
import SymptomsBlock from "./_components/symptom-blocks";

export default function Symptoms() {
  const [selectedSymbol, setSelectedSymbol] = useState<string>("")
  return (
    <div className=" container mx-auto py-8 space-y-4">
      <AlphabetList setSelectedSymbol={setSelectedSymbol} selectedSymbol={selectedSymbol as string}/>
      <SymptomsBlock selectedSymbol={selectedSymbol as string}/>
    </div>
  );
}
