import { MenuSquareIcon } from "lucide-react";
import { useTranslation } from "react-i18next";
import { Link, useLocation } from "react-router-dom";
import { type Alphabet, TreatmentsService } from "@/services/treatments";

interface AlphabetListProps {
  alphabetData?: Alphabet[];
  selectedLetter: string;
  setSelectedLetter: (value: string) => void;
  showAll?: boolean;
  setShowAll?: () => void;
}

const AlphabetList = ({
  alphabetData,
  selectedLetter,
  setSelectedLetter,
}: AlphabetListProps) => {
  const { t } = useTranslation();
  const location = useLocation();

  // Only fetch if alphabetData is not provided
  const { data: fetchedAlphabet, isLoading } =
    new TreatmentsService().useFetchTreatmentsAlphabetList();

  // Use provided data or fetched data
  const alphabet = alphabetData || fetchedAlphabet;

  // Check if we're on the main treatments page
  const isMainTreatmentsPage = location.pathname === "/treatments";

  if (!alphabetData && isLoading)
    return (
      <p className="text-muted-foreground">
        {t("landing-parts.treatment.loading-alphabet") ||
          "Загрузка алфавита..."}
      </p>
    );

  return (
    <div className="flex flex-col ">
      <div className="w-full bg-[#f2f6fb] dark:bg-gray-800 rounded-xl overflow-x-auto scrollbar-hide px-2 ">
        <ul className="flex gap-6 p-4 font-semibold text-lg text-[#43799b] dark:text-gray-300 w-max whitespace-nowrap xl:w-full xl:justify-center">
          {alphabet?.map((letterObj: Alphabet) => {
            const isActive = selectedLetter === letterObj.label;

            if (isMainTreatmentsPage) {
              return (
                <button
                  key={letterObj.slug}
                  type="button"
                  onClick={() => setSelectedLetter(letterObj.label)}
                  className={isActive ? "text-primary" : "hover:text-primary"}
                >
                  {letterObj.label}
                </button>
              );
            }

            return (
              <Link
                key={letterObj.slug}
                to={`/treatments/letter/${letterObj.label.toLowerCase()}`}
                className={isActive ? "text-primary" : "hover:text-primary"}
              >
                {letterObj.label}
              </Link>
            );
          })}

          {isMainTreatmentsPage ? (
            <button
              type="button"
              onClick={() => setSelectedLetter("all")}
              className={
                selectedLetter === "all" ? "text-primary" : "hover:text-primary"
              }
              aria-label="Show all treatments"
            >
              <MenuSquareIcon />
            </button>
          ) : (
            <Link
              to="/treatments"
              className="hover:text-primary"
              aria-label="Show all treatments"
            >
              <MenuSquareIcon />
            </Link>
          )}
        </ul>
      </div>
    </div>
  );
};

export default AlphabetList;
