import { X } from "lucide-react";
import { useMemo } from "react";
import { useTranslation } from "react-i18next";
import { cn } from "@/lib/utils";
import { SpecialitiesAPI } from "@/services/specialities";

const { useGetDoctorSpecialities } = new SpecialitiesAPI();

interface SelectProfessionProps {
  value: string[];
  defaultValue: string[];
  onValueChange: (values: string[]) => void;
  onClearAll: () => void;
}

export const ProfesionRefiner = ({
  value,
  defaultValue,
  onValueChange,
  onClearAll,
}: SelectProfessionProps) => {
  const { t } = useTranslation();
  const { data: doctorSpecialities } = useGetDoctorSpecialities();

  const currentValues = value?.length ? value : defaultValue || [];

  const sortedSpecialties = useMemo(() => {
    if (!doctorSpecialities?.data || doctorSpecialities.data.length === 0)
      return [];

    if (currentValues.length === 0) return doctorSpecialities.data;

    const selected = doctorSpecialities.data.filter((spec) =>
      currentValues.includes(spec.value)
    );
    const rest = doctorSpecialities.data.filter(
      (spec) => !currentValues.includes(spec.value)
    );

    return [...selected, ...rest];
  }, [doctorSpecialities?.data, currentValues]);

  const handleSpecialtyClick = (specialtyValue: string) => {
    const MAX_SELECTIONS = 3;

    if (currentValues.includes(specialtyValue)) {
      onValueChange(currentValues.filter((v) => v !== specialtyValue));
    } else {
      if (currentValues.length < MAX_SELECTIONS) {
        onValueChange([...currentValues, specialtyValue]);
      }
    }
  };

  const isSelected = (specialtyValue: string) => {
    return currentValues.includes(specialtyValue);
  };

  const isDisabled = (specialtyValue: string) => {
    return !isSelected(specialtyValue) && currentValues.length >= 3;
  };

  return (
    <div className="flex flex-col gap-2">
      {currentValues.length >= 3 && (
        <div className="text-xs text-muted-foreground">
          {t("common.maxSelectionsReached") ||
            "Maximum 3 selections reached. Deselect one to choose another."}
        </div>
      )}
      <div className="inline-flex flex-row items-center flex-nowrap overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        {currentValues.length > 0 && (
          <button
            type="button"
            onClick={onClearAll}
            className="flex items-center gap-1 px-2 py-1 text-sm text-primary hover:text-primary/80 whitespace-nowrap mr-2 border border-primary/20 rounded-full hover:bg-primary/5 transition-colors"
          >
            <X className="size-4" />
            <span>{t("common.clearAll") || "Hammasini tozalash"}</span>
          </button>
        )}
        {sortedSpecialties?.length &&
          sortedSpecialties?.map((specialist) => {
            const selected = isSelected(specialist.value);
            const disabled = isDisabled(specialist.value);

            return (
              <div key={specialist.label} className="mr-2">
                <button
                  type="button"
                  className={cn(
                    "px-2 py-1 rounded-full text-sm text-nowrap border transition-colors",
                    selected
                      ? "bg-primary text-white border-primary"
                      : disabled
                      ? "bg-background text-gray-400 dark:text-gray-500 border-muted-foreground/30 cursor-not-allowed opacity-50"
                      : "bg-background text-gray-500 dark:text-gray-200 hover:dark:text-gray-600 border-muted-foreground/50 hover:bg-gray-100"
                  )}
                  onClick={() => handleSpecialtyClick(specialist.value)}
                  disabled={disabled}
                >
                  {specialist.label}
                </button>
              </div>
            );
          })}
      </div>
    </div>
  );
};
