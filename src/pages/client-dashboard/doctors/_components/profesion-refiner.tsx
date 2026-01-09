import { useMemo } from "react";
import { cn } from "@/lib/utils";
import { SpecialitiesAPI } from "@/services/specialities";

const { useGetDoctorSpecialities } = new SpecialitiesAPI();

interface SelectProfessionProps {
  value: string;
  defaultValue: string;
  onValueChange: (value: string) => void;
}

export const ProfesionRefiner = ({
  value,
  defaultValue,
  onValueChange,
}: SelectProfessionProps) => {
  const { data: doctorSpecialities } = useGetDoctorSpecialities();

  const currentValue = value || defaultValue || "";

  const sortedSpecialties = useMemo(() => {
    if (!doctorSpecialities?.data || doctorSpecialities.data.length === 0)
      return [];

    const decodedSelected = currentValue
      ? decodeURIComponent(currentValue)
      : "";

    if (!decodedSelected) return doctorSpecialities.data;

    const selectedIndex = doctorSpecialities.data.findIndex(
      (spec) => spec.value === decodedSelected
    );

    if (selectedIndex === -1) return doctorSpecialities.data;

    const selected = doctorSpecialities.data[selectedIndex];
    const rest = doctorSpecialities.data.filter(
      (_, idx) => idx !== selectedIndex
    );

    return [selected, ...rest];
  }, [doctorSpecialities?.data, currentValue]);

  return (
    <div className="inline-flex flex-row items-center flex-nowrap overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
      {sortedSpecialties?.length &&
        sortedSpecialties?.map((specialist) => (
          <div key={specialist.label} className="mr-2">
            <button
              type="button"
              className={cn(
                "px-2 py-1 rounded-full text-sm text-nowrap border",
                currentValue === specialist.value
                  ? "bg-primary text-white border-primary"
                  : "bg-background text-gray-500 dark:text-gray-200 hover:dark:text-gray-600 border-muted-foreground/50 hover:bg-gray-100"
              )}
              onClick={() => onValueChange(specialist.value)}
            >
              {specialist.label}
            </button>
          </div>
        ))}
    </div>
  );
};
