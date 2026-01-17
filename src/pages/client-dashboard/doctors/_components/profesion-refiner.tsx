import { cn } from "@/lib/utils";
import { SpecialitiesAPI } from "@/services/specialities";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { useMemo, useRef } from "react";
import { useTranslation } from "react-i18next";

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

  const scrollRef = useRef<HTMLDivElement>(null);

  const handleScroll = (direction: "left" | "right") => {
    if (scrollRef.current) {
      const scrollAmount = 200;
      scrollRef.current.scrollBy({
        left: direction === "left" ? -scrollAmount : scrollAmount,
        behavior: "smooth",
      });
    }
  };

  const currentValues = value?.length ? value : defaultValue || [];

  const sortedSpecialties = useMemo(() => {
    if (!doctorSpecialities?.data || doctorSpecialities.data.length === 0)
      return [];

    if (currentValues.length === 0) return doctorSpecialities.data;

    const selected = doctorSpecialities.data.filter((spec) =>
      currentValues.includes(spec.value),
    );
    const rest = doctorSpecialities.data.filter(
      (spec) => !currentValues.includes(spec.value),
    );

    return [...selected, ...rest];
  }, [doctorSpecialities?.data, currentValues]);

  const handleSpecialtyClick = (specialtyValue: string) => {
    const MAX_SELECTIONS = 3;
    if (currentValues.includes(specialtyValue)) {
      onValueChange(currentValues.filter((v) => v !== specialtyValue));
    } else if (currentValues.length < MAX_SELECTIONS) {
      onValueChange([...currentValues, specialtyValue]);
    }
  };

  const isSelected = (specialtyValue: string) =>
    currentValues.includes(specialtyValue);
  const isDisabled = (specialtyValue: string) =>
    !isSelected(specialtyValue) && currentValues.length >= 3;

  return (
    <div className="flex flex-col gap-2 relative w-full">
      {currentValues.length >= 3 && (
        <div className="text-xs text-muted-foreground">
          {t("common.maxSelectionsReached") || "Maximum 3 selections reached."}
        </div>
      )}

      <div className="relative flex items-center group">
        <button
          type="button"
          onClick={() => handleScroll("left")}
          className="absolute left-0 z-20 bg-[#FFF1F2] text-[#E11D48] hover:bg-[#FFE4E6] h-10 w-10 rounded-full flex items-center justify-center opacity-90 hover:opacity-100 transition-opacity shadow-sm border-none"
        >
          <ChevronLeft className="size-5" />
        </button>

        <div
          ref={scrollRef}
          className="inline-flex flex-row items-center flex-nowrap overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden scroll-smooth w-full py-1 px-12"
        >
          {currentValues.length > 0 && (
            <button
              type="button"
              onClick={onClearAll}
              className="flex items-center gap-1 px-3 py-1 text-sm text-primary hover:text-primary/80 whitespace-nowrap mr-2 border border-primary/20 rounded-full hover:bg-primary/5 transition-colors"
            >
              <X className="size-4" />
              <span>{t("common.clearAll") || "Tozalash"}</span>
            </button>
          )}

          {sortedSpecialties?.map((specialist) => (
            <div key={specialist.value} className="mr-2">
              <button
                type="button"
                className={cn(
                  "px-3 py-1 rounded-full text-sm text-nowrap border transition-colors",
                  isSelected(specialist.value)
                    ? "bg-primary text-white border-primary"
                    : isDisabled(specialist.value)
                      ? "bg-background text-gray-400 border-muted-foreground/30 cursor-not-allowed opacity-50"
                      : "bg-background text-gray-500 border-muted-foreground/50 hover:bg-gray-100",
                )}
                onClick={() => handleSpecialtyClick(specialist.value)}
                disabled={isDisabled(specialist.value)}
              >
                {specialist.label}
              </button>
            </div>
          ))}
        </div>
        <button
          type="button"
          onClick={() => handleScroll("right")}
          className="absolute right-[15px] z-20 bg-[#FFF1F2] text-[#E11D48] hover:bg-[#FFE4E6] h-10 w-10 rounded-full flex items-center justify-center opacity-90 hover:opacity-100 transition-opacity shadow-sm border-none"
        >
          <ChevronRight className="size-5" />
        </button>
      </div>
    </div>
  );
};
