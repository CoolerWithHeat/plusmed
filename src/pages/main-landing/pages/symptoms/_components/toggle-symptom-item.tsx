import { Button } from "@/components/ui/button";
import { useState } from "react";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { ChevronDown, ChevronUp } from "lucide-react";
import {
  TooltipContent,
  TooltipTrigger,
  Tooltip,
} from "@radix-ui/react-tooltip";

interface LinkItem {
  slug: string;
  label: string;
}

interface CategoryItem {
  letter: string;
  links: LinkItem[];
  slug: string;
}

interface CommonToggleProps {
  list: CategoryItem[];
  selectedSymbol?: string;
  showAll?: boolean;
  setShowAll?: () => {};
}

const VISIBLE_LINKS_COUNT = 8;

export default function CommonToggle({
  list,
  selectedSymbol,
  showAll,
}: CommonToggleProps) {
  const [expandedByLetter, setExpandedByLetter] = useState<
    Record<string, boolean>
  >({});
  const { t } = useTranslation();

  const toggleByLetter = (letter: string) => {
    setExpandedByLetter((prev) => ({
      ...prev,
      [letter]: !prev[letter],
    }));
  };

  const currentSymbol = selectedSymbol
    ? list.find((item) => item.letter === selectedSymbol)
    : null;

  if (currentSymbol) {
    return (
      <div className="flex flex-col gap-2">
        <h5 className="text-lg font-semibold">{currentSymbol.letter}</h5>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-2">
          {currentSymbol.links.map((link) => (
            <Link
              key={link.slug}
              to={`/symptoms/${link.slug}`}
              className="text-blue-600 hover:underline"
            >
              {link.label}
            </Link>
          ))}
        </div>
      </div>
    );
  }

  const renderLinks = (item: CategoryItem) => {
    if (showAll) return item.links;

    const isExpanded = expandedByLetter[item.letter] ?? false;
    return isExpanded ? item.links : item.links.slice(0, VISIBLE_LINKS_COUNT);
  };

  if (selectedSymbol === "all") {
    return (
      <div>
        <ul className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {list.map((item) => (
            <li key={item.letter} className="flex flex-col gap-2">
              <div className="flex justify-between items-center">
                <h5 className="text-lg font-semibold">{item.letter}</h5>
                {!(expandedByLetter[item.letter] ?? false) &&
                  item.links.length > VISIBLE_LINKS_COUNT && (
                    <Button
                      type="button"
                      variant="outline"
                      className="!bg-transparent border-none text-base font-semibold p-0 self-start mr-6"
                      onClick={() => toggleByLetter(item.letter)}
                    >
                      <Tooltip>
                        <TooltipTrigger asChild>
                          <button type="button" className="ml-2">
                            <ChevronDown className="text-black" />
                          </button>
                        </TooltipTrigger>
                        <TooltipContent>
                          <p>{t("landing-parts.symptom.open-button")}</p>
                        </TooltipContent>
                      </Tooltip>
                      ({item.links.length - VISIBLE_LINKS_COUNT})
                    </Button>
                  )}

                {(expandedByLetter[item.letter] ?? false) && (
                  <Button
                    type="button"
                    variant="outline"
                    className="!bg-transparent border-none text-base font-semibold p-0 text-red-500 hover:text-red-600 mr-6"
                    onClick={() => toggleByLetter(item.letter)}
                  >
                        <Tooltip>
                        <TooltipTrigger asChild>
                          <button type="button" className="ml-2">
                            <ChevronUp className="" />
                          </button>
                        </TooltipTrigger>
                        <TooltipContent>
                          <p>{t("landing-parts.symptom.close-button")}</p>
                        </TooltipContent>
                      </Tooltip>
                
                  </Button>
                )}
              </div>

              <div className="flex flex-col gap-2">
                {renderLinks(item).map((link) => (
                  <Link
                    key={link.slug}
                    to={`/symptoms/${link.slug}`}
                    className="text-blue-600 hover:underline"
                  >
                    {link.label}
                  </Link>
                ))}
              </div>
            </li>
          ))}
        </ul>
      </div>
    );
  }
}
