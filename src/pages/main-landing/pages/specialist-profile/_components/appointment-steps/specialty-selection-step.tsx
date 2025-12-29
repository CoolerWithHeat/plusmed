import { useTranslation } from "react-i18next";

import { Textarea } from "@/components/ui/textarea";
import { cn } from "@/lib/utils";
import { APPOINTMENT_DURATION_OPTIONS } from "../appointment-dialog.constants";
import { SpecialtyCarousel } from "../specialty-carousel";

interface Specialty {
  id: number;
  name: string;
  code: string;
}

export interface SpecialtySelectionStepProps {
  specialties: Specialty[];
  selectedSpecialtyId: number | null;
  isLoadingSpecialties: boolean;
  setSelectedSpecialtyId: (id: number | null) => void;
  symptomsDescription: string;
  setSymptomsDescription: (description: string) => void;
  selectedDuration: number;
  setSelectedDuration: (duration: number) => void;
}

export function SpecialtySelectionStep({
  specialties,
  selectedSpecialtyId,
  isLoadingSpecialties,
  setSelectedSpecialtyId,
  symptomsDescription,
  setSymptomsDescription,
  selectedDuration,
  setSelectedDuration,
}: SpecialtySelectionStepProps) {
  const { t } = useTranslation();

  return (
    <>
      {/* Specialty Selection */}
      <div className="px-5 pb-4">
        <h4 className="text-base font-semibold font-montserrat text-[#000D24] dark:text-gray-200 mb-3">
          {t("landing-parts.doctor-profile.select-specialty")}
        </h4>
        <div className="relative">
          <SpecialtyCarousel
            specialties={specialties}
            selectedSpecialtyId={selectedSpecialtyId}
            isLoading={isLoadingSpecialties}
            onSelectSpecialty={setSelectedSpecialtyId}
          />
        </div>
      </div>

      {/* Symptoms Description */}
      <div className="px-5 pb-4">
        <h4 className="text-base font-semibold font-montserrat text-[#000D24] dark:text-gray-200 mb-3">
          {t("landing-parts.doctor-profile.symptoms-description")}
        </h4>
        <Textarea
          placeholder={t("landing-parts.doctor-profile.symptoms-placeholder")}
          value={symptomsDescription}
          onChange={(e) => setSymptomsDescription(e.target.value)}
          className="min-h-[120px] resize-none"
        />
      </div>

      {/* Duration Selection */}
      <div className="px-5 pb-6">
        <div className="grid grid-cols-4 gap-2">
          {APPOINTMENT_DURATION_OPTIONS.map((duration) => (
            <button
              key={duration}
              type="button"
              onClick={() => setSelectedDuration(duration)}
              className={cn(
                "py-2 px-2 rounded-2xl text-center transition-all border-2 font-montserrat text-sm font-medium",
                selectedDuration === duration
                  ? "bg-primary text-white border-primary"
                  : "bg-background text-black dark:text-gray-200 border-gray-200 dark:border-gray-600 hover:bg-[#06D6A0]/5 dark:hover:bg-gray-700"
              )}
            >
              {duration} {t("landing-parts.doctor-profile.minute")}
            </button>
          ))}
        </div>
      </div>
    </>
  );
}
