import { MenuSquareIcon } from "lucide-react";

interface AlphabetListProps {
  selectedLetter: string;
  setSelectedLetter: (letter: string) => void;
  setShowAll?: () => void;
  showAll?: boolean;
  alphabetData: { label: string; slug: string }[];
}

export default function AlphabetList({
  selectedLetter,
  setSelectedLetter,
  alphabetData,
}: AlphabetListProps) {


  return (
    <div className="w-full bg-[#f2f6fb] rounded-xl overflow-x-auto scrollbar-hide px-2">
      <ul className="flex gap-6 p-4 font-semibold text-lg text-[#43799b] w-max whitespace-nowrap xl:w-full xl:justify-center">
        {alphabetData.map((symbl) => (
          <button
            key={symbl.slug}
            type="button"
            onClick={() => setSelectedLetter(symbl.label)}
            className={
              selectedLetter === symbl.label ? "text-primary" : "hover:text-primary"
            }
          >
            {symbl.label}
          </button>
        ))}
        <button
          type="button"
          onClick={() => setSelectedLetter("all")}
          className={selectedLetter === "all" ? "text-primary" : "hover:text-primary"}
        >
            <MenuSquareIcon />
        </button>
      </ul>
    </div>
  );
}
