import { SymptomsService } from "@/services/symptoms";
import { MenuSquareIcon } from "lucide-react"; 
import { useTranslation } from "react-i18next";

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

     const { t } = useTranslation();

  const { data: alphabet, isLoading } = new SymptomsService().useFetchAlphabetList();

  if (isLoading) return <p>{t("landing-parts.symptom.loading-alphabet")}</p>;

  return (
    <div className="flex flex-col ">
   <div className="w-full bg-[#f2f6fb] rounded-xl overflow-x-auto scrollbar-hide px-2 ">
       <ul className="flex gap-6 p-4 font-semibold text-lg text-[#43799b] w-max whitespace-nowrap xl:w-full xl:justify-center">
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
    </div>
  );
};

export default AlphabetList;
