import { cn } from "@/lib/utils";
import type { TariffCard } from "@/services/docstors";

interface TariffPlanCardProps {
  plan: TariffCard;
  isSelected: boolean;
  onSelect: (planId: string) => void;
}

export function TariffPlanCard({
  plan,
  isSelected,
  onSelect,
}: TariffPlanCardProps) {
  return (
    <button
      type="button"
      onClick={() => onSelect(String(plan.id))}
      className={cn(
        "w-full py-1.5 px-1.5 rounded-xl text-center transition-all flex flex-col items-center justify-center min-h-12",
        isSelected
          ? "bg-primary text-white"
          : "bg-[#FFE4EA] dark:bg-gray-700 text-primary dark:text-pink-300"
      )}
    >
      <p className="font-bold font-montserrat text-xs mb-1">{plan.name}</p>
      <p className="text-xs font-montserrat font-medium mb-1">
        {plan.timeName}
      </p>
      <p className="font-bold font-montserrat text-xs">
        {plan.price.toLocaleString()} so'm
      </p>
    </button>
  );
}
