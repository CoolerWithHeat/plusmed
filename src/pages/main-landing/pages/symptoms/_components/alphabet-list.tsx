import { MenuSquareIcon } from "lucide-react";
import { useTranslation } from "react-i18next";
import { Link, useLocation } from "react-router-dom";
import { SymptomsService } from "@/services/symptoms";
import { AlphabetListSkeleton } from "./symptoms-skeleton";

interface Letter {
  label: string;
  slug: string;
}

interface AlphabetListProps {
  selectedSymbol: string;
  setSelectedSymbol: (value: string) => void;
  showAll?: boolean;
  setShowAll?: () => void;
}

const AlphabetList = ({
  selectedSymbol,
  setSelectedSymbol,
}: AlphabetListProps) => {
  const { t } = useTranslation();
  const location = useLocation();

  const { data: alphabet, isLoading } =
    new SymptomsService().useFetchAlphabetList();

  // Check if we're on the main symptoms page
  const isMainSymptomsPage = location.pathname === "/symptoms";

  if (isLoading) return <AlphabetListSkeleton />;

  return (
    <div className="flex flex-col ">
      <div className="w-full bg-[#f2f6fb] rounded-xl overflow-x-auto scrollbar-hide px-2 ">
        <ul className="flex gap-6 p-4 font-semibold text-lg text-[#43799b] w-max whitespace-nowrap xl:w-full xl:justify-center">
          {alphabet?.map((letterObj: Letter) => {
            const isActive = selectedSymbol === letterObj.label;

            if (isMainSymptomsPage) {
              return (
                <button
                  key={letterObj.slug}
                  type="button"
                  onClick={() => setSelectedSymbol(letterObj.label)}
                  className={isActive ? "text-primary" : "hover:text-primary"}
                >
                  {letterObj.label}
                </button>
              );
            }

            return (
              <Link
                key={letterObj.slug}
                to={`/symptoms/letter/${letterObj.label.toLowerCase()}`}
                className={isActive ? "text-primary" : "hover:text-primary"}
              >
                {letterObj.label}
              </Link>
            );
          })}

          {isMainSymptomsPage ? (
            <button
              type="button"
              onClick={() => setSelectedSymbol("all")}
              className={
                selectedSymbol === "all" ? "text-primary" : "hover:text-primary"
              }
              aria-label="Show all symptoms"
            >
              <MenuSquareIcon />
            </button>
          ) : (
            <Link
              to="/symptoms"
              className="hover:text-primary"
              aria-label="Show all symptoms"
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
