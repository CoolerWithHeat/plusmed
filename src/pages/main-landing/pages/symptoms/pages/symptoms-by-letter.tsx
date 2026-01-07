import { useState } from "react";
import { useTranslation } from "react-i18next";
import { useParams } from "react-router-dom";
import PageWrapper from "@/components/common/page-wrapper";
import { SymptomsService } from "@/services/symptoms";
import AlphabetList from "../_components/alphabet-list";
import SymptomsList from "../_components/symptoms-list";
import { SymptomsByLetterSkeleton } from "../_components/symptoms-skeleton";

const symptomsService = new SymptomsService();

export default function SymptomsByLetter() {
  const { t } = useTranslation();
  const params = useParams<{ letter: string }>();
  const letter = params.letter?.toUpperCase() || "";

  const [selectedSymbol, setSelectedSymbol] = useState<string>(letter);

  const { data: symptoms, isLoading } =
    symptomsService.useFetchSymptomsByAlphabet({
      alphabet: letter,
    });

  return (
    <PageWrapper className="container mx-auto space-y-4 py-8 mb-20">
      <AlphabetList
        setSelectedSymbol={setSelectedSymbol}
        selectedSymbol={selectedSymbol}
      />

      <div className="space-y-4">
        <h1 className="text-2xl font-bold text-foreground">
          {t("landing-parts.symptom.symptom-on-letter")} &quot;{letter}&quot;
        </h1>

        {isLoading && <SymptomsByLetterSkeleton />}

        {!isLoading && symptoms && symptoms.length > 0 && (
          <SymptomsList symptoms={symptoms} />
        )}

        {!isLoading && (!symptoms || symptoms.length === 0) && (
          <p className="text-gray-500 dark:text-gray-400 text-center py-8">
            {t("landing-parts.symptom.no-symptoms-found")}
          </p>
        )}
      </div>
    </PageWrapper>
  );
}
