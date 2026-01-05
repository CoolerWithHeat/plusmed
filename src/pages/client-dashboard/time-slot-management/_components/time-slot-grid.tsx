"use client";

import { useTranslation } from "react-i18next";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { cn } from "@/lib/utils";

interface TimeSlotGridProps {
  slots: string[];
  selectedSlots: string[];
  availableSlots: string[];
  onSlotClick: (slot: string) => void;
  isLoading: boolean;
}

export function TimeSlotGrid({
  slots,
  selectedSlots,
  availableSlots,
  onSlotClick,
  isLoading,
}: TimeSlotGridProps) {
  const { t } = useTranslation();

  const getSlotStyle = (slot: string) => {
    const isSelected = selectedSlots.includes(slot);
    const isAvailable = availableSlots.includes(slot);

    if (isSelected) {
      return "bg-primary text-primary-foreground border-primary shadow-lg scale-105 hover:bg-primary hover:border-primary";
    }

    if (isAvailable) {
      return "bg-destructive/10 text-destructive border-destructive/30 hover:bg-destructive/20 hover:border-destructive/50";
    }

    return "bg-muted/50 text-foreground border-muted hover:bg-primary/10 hover:border-primary/50";
  };

  return (
    <Card className="p-3 sm:p-4 md:p-6">
      <div className="space-y-3 sm:space-y-4">
        <div>
          <h3 className="text-base sm:text-lg font-semibold mb-3 sm:mb-4">
            {t("time-slot-management.available-slots")}
          </h3>
          <div
            className="grid grid-cols-2 xs:grid-cols-3 sm:grid-cols-4 md:grid-cols-5 lg:grid-cols-6 xl:grid-cols-7 gap-1.5 sm:gap-2 md:gap-2.5 max-h-[60vh] sm:max-h-[50vh] overflow-y-auto pr-1 sm:pr-2 pb-2 p-0.5 sm:p-1"
            style={{
              scrollbarWidth: "thin",
              scrollbarColor: "rgba(100,116,139,0.5) transparent",
            }}
          >
            {slots.map((slot) => (
              <Button
                key={slot}
                type="button"
                variant="outline"
                disabled={isLoading}
                onClick={() => onSlotClick(slot)}
                className={cn(
                  "h-12 sm:h-13 md:h-14 rounded-xl sm:rounded-2xl transition-all active:scale-95 font-medium border-2 text-xs sm:text-sm md:text-base px-1 sm:px-3",
                  getSlotStyle(slot)
                )}
                title={
                  availableSlots.includes(slot)
                    ? t("time-slot-management.click-to-remove")
                    : t("time-slot-management.click-to-add")
                }
              >
                <span className="text-[10px] xs:text-xs sm:text-sm md:text-md leading-tight">
                  {slot}
                </span>
              </Button>
            ))}
          </div>
        </div>
      </div>
    </Card>
  );
}
