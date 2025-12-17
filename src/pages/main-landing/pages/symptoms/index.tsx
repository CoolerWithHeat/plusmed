import AlphabetList from "./_components/alphabet-list";
import SymptomsBlock from "./_components/symptom-blocks";

export default function Symptoms() {
  return (
    <div className=" container mx-auto py-8 space-y-4">
      <AlphabetList />
      <SymptomsBlock />
    </div>
  );
}
