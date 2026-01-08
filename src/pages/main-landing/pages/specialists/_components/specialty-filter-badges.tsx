import { useMemo } from "react";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import type { IDoctorSpecialities } from "@/types/specialities";

interface SpecialtyFilterBadgesProps {
  specialties: IDoctorSpecialities[];
  selectedProfession: string;
  onSpecialtySelect: (value: string) => void;
  isLoading?: boolean;
}

export function SpecialtyFilterBadges({
  specialties,
  selectedProfession,
  onSpecialtySelect,
  isLoading = false,
}: SpecialtyFilterBadgesProps) {
  const sortedSpecialties = useMemo(() => {
    if (!specialties || specialties.length === 0) return [];

    const decodedSelected = selectedProfession
      ? decodeURIComponent(selectedProfession)
      : "";

    if (!decodedSelected) return specialties;

    const selectedIndex = specialties.findIndex(
      (spec) => spec.value === decodedSelected
    );

    if (selectedIndex === -1) return specialties;

    const selected = specialties[selectedIndex];
    const rest = specialties.filter((_, idx) => idx !== selectedIndex);

    return [selected, ...rest];
  }, [specialties, selectedProfession]);

  if (isLoading) {
    return (
      <div className="flex gap-2 overflow-x-auto pb-2 no-scrollbar">
        {[...Array(8)].map((_, idx) => (
          <div
            key={idx}
            className="h-8 w-24 bg-gray-200 dark:bg-gray-700 rounded-full animate-pulse flex-shrink-0"
          />
        ))}
      </div>
    );
  }

  if (!specialties || specialties.length === 0) return null;

  return (
    <div className="flex gap-2 overflow-x-auto pb-2 no-scrollbar">
      {sortedSpecialties.map((specialty) => {
        const decodedSelected = selectedProfession
          ? decodeURIComponent(selectedProfession)
          : "";
        const isSelected = specialty.value === decodedSelected;

        return (
          <Badge
            key={specialty.value}
            onClick={() => onSpecialtySelect(specialty.value)}
            variant={isSelected ? "default" : "outline"}
            className={cn(
              "cursor-pointer px-4 py-2 text-sm font-medium whitespace-nowrap transition-all flex-shrink-0",
              isSelected
                ? "bg-primary text-primary-foreground hover:bg-primary/90"
                : "bg-background hover:bg-accent hover:text-accent-foreground"
            )}
          >
            {specialty.label}
          </Badge>
        );
      })}
    </div>
  );
}
