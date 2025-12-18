import { SymptomsService } from "@/services/symptoms";
import { MenuSquareIcon } from "lucide-react";

interface Letter {
  label: string;
  slug: string;
}

const AlphabetList = ({
  selectedSymbol,
  setSelectedSymbol,
}: {
  selectedSymbol: string;
  setSelectedSymbol: (value: string) => void;
  showAll?: boolean;
  setShowAll?: () => void; 
}) => {

  const { data: alphabet, isLoading } = new SymptomsService().useFetchAlphabetList();

  if (isLoading) return <p>Загрузка алфавита...</p>;

  return (
    <div className="flex flex-col items-center gap-2">
      <ul className="flex gap-6 bg-[#f2f6fb] p-2 px-4 rounded-xl font-semibold text-lg text-[#43799b]">
        {alphabet?.map((letterObj: Letter) => (
          <button
            key={letterObj.slug}
            type="button"
            onClick={() => setSelectedSymbol(letterObj.label)}
            className={selectedSymbol === letterObj.label ? "text-primary" : "hover:text-primary"}
          >
            {letterObj.label}
          </button>
        ))}
         <button
            type="button"
            onClick={() => setSelectedSymbol("all")}
            className={selectedSymbol === "all" ? "text-primary" : "hover:text-primary"}
          >
            <MenuSquareIcon />
          </button>
      </ul>
    </div>
  );
};

export default AlphabetList;
