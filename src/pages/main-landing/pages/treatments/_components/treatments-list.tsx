import { ChevronUp } from "lucide-react";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import { Link } from "react-router-dom";
import { EmptyPlaceholder } from "@/components/empty-placeholder";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { type TreatmentLink, TreatmentsService } from "@/services/treatments";
import {
  TreatmentsBlocksSkeleton,
  TreatmentsByLetterSkeleton,
} from "./treatments-skeleton";

interface TreatmentListProps {
  selectedLetter: string;
}

const { useFetchTreatmentsList } = new TreatmentsService();

const VISIBLE_LINKS_COUNT = 8;

export default function TreatmentsList({ selectedLetter }: TreatmentListProps) {
  const { data: treatments, isLoading, error } = useFetchTreatmentsList();
  const { t } = useTranslation();

  const [expandedLetter, setExpandedLetter] = useState<string | null>(null);

  if (isLoading) {
    return selectedLetter !== "all" && selectedLetter.length === 1 ? (
      <TreatmentsByLetterSkeleton />
    ) : (
      <TreatmentsBlocksSkeleton />
    );
  }

  if (error) {
    return (
      <EmptyPlaceholder className="h-[400px]">
        <EmptyPlaceholder.Icon
          icon={
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth={1.5}
              stroke="currentColor"
              className="w-8 h-8"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M12 9v3.75m-9.303 3.376c-.866 1.5.217 3.374 1.948 3.374h14.71c1.73 0 2.813-1.874 1.948-3.374L13.949 3.378c-.866-1.5-3.032-1.5-3.898 0L2.697 16.126zM12 15.75h.007v.008H12v-.008z"
              />
            </svg>
          }
        />
        <EmptyPlaceholder.Title>
          {t("landing-parts.treatment.error") || "Ошибка загрузки"}
        </EmptyPlaceholder.Title>
        <EmptyPlaceholder.Description>
          {(error as Error).message}
        </EmptyPlaceholder.Description>
      </EmptyPlaceholder>
    );
  }

  if (!treatments || treatments.length === 0) {
    return (
      <EmptyPlaceholder className="h-[400px]">
        <EmptyPlaceholder.Icon
          icon={
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth={1.5}
              stroke="currentColor"
              className="w-8 h-8"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M9.75 9.75l4.5 4.5m0-4.5l-4.5 4.5M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
              />
            </svg>
          }
        />
        <EmptyPlaceholder.Title>
          {t("landing-parts.treatment.noTreatments") || "Лечений нет"}
        </EmptyPlaceholder.Title>
        <EmptyPlaceholder.Description>
          {t("landing-parts.treatment.noTreatments-description") ||
            "В данный момент список методов лечения пуст."}
        </EmptyPlaceholder.Description>
      </EmptyPlaceholder>
    );
  }

  const filteredTreatments =
    selectedLetter === "all"
      ? treatments
      : treatments.filter((item) => item.letter === selectedLetter);

  // When a single letter is selected, show only that treatment's links
  if (selectedLetter !== "all" && selectedLetter.length === 1) {
    // Find the specific treatment for this letter
    const treatmentForLetter = treatments.find(
      (treatment) => treatment.letter === selectedLetter
    );

    if (!treatmentForLetter) {
      return (
        <EmptyPlaceholder className="h-[400px]">
          <EmptyPlaceholder.Icon
            icon={
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth={1.5}
                stroke="currentColor"
                className="w-8 h-8"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M21 21l-5.197-5.197m0 0A7.5 7.5 0 105.196 5.196a7.5 7.5 0 0010.607 10.607z"
                />
              </svg>
            }
          />
          <EmptyPlaceholder.Title>
            {t("landing-parts.treatment.no-data-for-letter") || "Нет данных"}
          </EmptyPlaceholder.Title>
          <EmptyPlaceholder.Description>
            {t("landing-parts.treatment.no-data-for-letter-description") ||
              `Нет методов лечения для буквы ${selectedLetter}`}
          </EmptyPlaceholder.Description>
        </EmptyPlaceholder>
      );
    }

    const links = treatmentForLetter.links || [];

    return (
      <div className="">
        <h4 className="font-semibold text-lg mb-2 text-foreground">
          {selectedLetter}
        </h4>

        <ul className="space-y-1 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {links.length > 0 ? (
            links.map((link: TreatmentLink) => (
              <li
                key={link.slug}
                className="text-blue-500 dark:text-blue-400 text-base hover:underline"
              >
                <Link to={`/treatments/${link.slug}`}>
                  {link.label || link.title}
                </Link>
              </li>
            ))
          ) : (
            <li className="text-muted-foreground">
              {t("landing-parts.treatment.no-links") || "Нет ссылок"}
            </li>
          )}
        </ul>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {filteredTreatments.map((treatment) => {
          const links = treatment.links || [];
          const isExpanded = expandedLetter === treatment.letter;

          const visibleLinks = isExpanded
            ? links
            : links.slice(0, VISIBLE_LINKS_COUNT);

          const hiddenCount = links.length - VISIBLE_LINKS_COUNT;

          return (
            <div key={treatment.letter}>
              <div className="flex justify-between mr-4">
                <h4 className="font-semibold text-lg text-foreground">
                  {treatment.letter}
                </h4>
                {links.length > VISIBLE_LINKS_COUNT && (
                  <div className="text-base font-semibold mt-1">
                    {isExpanded ? (
                      <Tooltip>
                        <TooltipTrigger asChild>
                          <button
                            type="button"
                            className="ml-2 text-primary hover:text-primary/80"
                            onClick={() =>
                              setExpandedLetter(
                                isExpanded ? null : treatment.letter
                              )
                            }
                          >
                            <ChevronUp className="text-primary" />
                          </button>
                        </TooltipTrigger>
                        <TooltipContent>
                          <p>
                            {" "}
                            {t("landing-parts.treatment.close-button") ||
                              "Скрыть"}
                          </p>
                        </TooltipContent>
                      </Tooltip>
                    ) : (
                      <Tooltip>
                        <TooltipTrigger asChild>
                          <button
                            type="button"
                            className="flex gap-1 ml-2 text-muted-foreground hover:text-foreground"
                            onClick={() =>
                              setExpandedLetter(
                                isExpanded ? null : treatment.letter
                              )
                            }
                          >
                            <ChevronUp className="" /> ({hiddenCount})
                          </button>
                        </TooltipTrigger>
                        <TooltipContent>
                          <p>
                            {" "}
                            {t("landing-parts.treatment.open-button") ||
                              "Показать больше"}
                          </p>
                        </TooltipContent>
                      </Tooltip>
                    )}
                  </div>
                )}
              </div>

              <ul className="space-y-1">
                {visibleLinks.map((link: TreatmentLink) => (
                  <li key={link.slug}>
                    <Link
                      to={`/treatments/${link.slug}`}
                      className="text-blue-500 dark:text-blue-400 text-base hover:underline"
                    >
                      {link.label || link.title}
                    </Link>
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
