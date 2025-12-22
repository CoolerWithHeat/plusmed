// _components/treatments-list.tsx
import { useState } from "react";
import { TreatmentsService } from "@/services/treatments";
import { useTranslation } from "react-i18next";
import {
  TooltipContent,
  TooltipTrigger,
  Tooltip,
} from "@radix-ui/react-tooltip";
import { ChevronUp } from "lucide-react";

interface TreatmentListProps {
  selectedLetter: string;
}

const VISIBLE_LINKS_COUNT = 8;

export default function TreatmentsList({ selectedLetter }: TreatmentListProps) {
  const {
    data: treatments,
    isLoading,
    error,
  } = new TreatmentsService().useFetchTreatmentsList();
  const { t } = useTranslation();

  const [expandedLetter, setExpandedLetter] = useState<string | null>(null);

  if (isLoading) return <p>Загрузка...</p>;
  if (error) return <p>Ошибка: {(error as Error).message}</p>;
  if (!treatments || treatments.length === 0) return <p>Лечений нет</p>;

  const filteredTreatments =
    selectedLetter === "all"
      ? treatments
      : treatments.filter((item: any) => item.letter === selectedLetter);

  if (selectedLetter !== "all" && selectedLetter.length === 1) {
    console.log(selectedLetter, filteredTreatments);
    return (
      <div className="">
        <h4 className="font-semibold text-lg mb-2">{selectedLetter}</h4>

        <ul className="space-y-1 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {filteredTreatments
            .find((treatment: any) => treatment?.letter === selectedLetter)
            ?.links?.map((link: any) => (
              <li key={link.slug} className="text-blue-500 text-base">
                {link.title}
              </li>
            )) || <li>Нет ссылок</li>}
        </ul>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {filteredTreatments.map((treatment: any) => {
          const links = treatment.links || [];
          const isExpanded = expandedLetter === treatment.letter;

          const visibleLinks = isExpanded
            ? links
            : links.slice(0, VISIBLE_LINKS_COUNT);

          const hiddenCount = links.length - VISIBLE_LINKS_COUNT;

          return (
            <div key={treatment.letter}>
              <div className="flex justify-between mr-4">
                <h4 className="font-semibold text-lg">{treatment.letter}</h4>
                {links.length > VISIBLE_LINKS_COUNT && (
                  <button
                    type="button"
                    className="text-base font-semibold mt-1"
                    onClick={() =>
                      setExpandedLetter(isExpanded ? null : treatment.letter)
                    }
                  >
                    {isExpanded ? (
                      <Tooltip>
                        <TooltipTrigger asChild>
                          <button type="button" className="ml-2">
                            <ChevronUp className="text-primary" />
                          </button>
                        </TooltipTrigger>
                        <TooltipContent>
                          <p > {t("landing-parts.treatments.close-button")}</p>
                        </TooltipContent>
                      </Tooltip>
                    ) : (
                      <Tooltip>
                        <TooltipTrigger asChild  className="flex gap-1">
                          <button type="button" className="ml-2">
                            <ChevronUp className="" /> (
                            {hiddenCount})
                          </button>
                        </TooltipTrigger>
                        <TooltipContent>
                          <p> {t("landing-parts.treatments.open-button")}</p>
                        </TooltipContent>
                      </Tooltip>
                    )}
                  </button>
                )}
              </div>

              <ul className="space-y-1">
                {visibleLinks.map((link: any) => (
                  <li key={link.slug} className="text-blue-500 text-base">
                    {link.title}
                  </li>
                ))}
              </ul>
            </div>
          );
        })}
      </div>
    </div>
  );
}
