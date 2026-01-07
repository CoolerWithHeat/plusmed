"use client";

import { useTranslation } from "react-i18next";
import { Badge } from "@/components/ui/badge";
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

    if (isSelected && !isAvailable) {
      return "bg-green-500 dark:bg-green-600 text-white border-green-600 dark:border-green-700 shadow-lg scale-105 hover:bg-green-600 dark:hover:bg-green-700 hover:border-green-700 dark:hover:border-green-800 font-semibold";
    }

    if (isSelected && isAvailable) {
      return "bg-amber-500 dark:bg-amber-600 text-white border-amber-600 dark:border-amber-700 shadow-lg scale-105 hover:bg-amber-600 dark:hover:bg-amber-700 hover:border-amber-700 dark:hover:border-amber-800 font-semibold";
    }

    if (isAvailable) {
      return "bg-red-500 dark:bg-red-600 text-white border-red-600 dark:border-red-700 hover:bg-red-600 dark:hover:bg-red-700 hover:border-red-700 dark:hover:border-red-800 font-medium";
    }

    return "bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-400 border-gray-300 dark:border-gray-700 hover:bg-green-50 dark:hover:bg-green-950/20 hover:border-green-300 dark:hover:border-green-800";
  };

  return (
    <Card className="p-3 sm:p-4 md:p-6">
      <div className="space-y-3 sm:space-y-4">
        <div>
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-3 sm:mb-4">
            <h3 className="text-base sm:text-lg font-semibold">
              {t("time-slot-management.available-slots")}
            </h3>

            {/* Color Legend Badges */}
            <div className="flex flex-wrap items-center gap-2 text-xs">
              <Badge className="bg-red-500 hover:bg-red-500 text-white border-red-600 gap-1.5 py-1">
                <span className="w-2 h-2 rounded-full bg-white"></span>
                {t("time-slot-management.legend.active", "Active")}
              </Badge>
              <Badge className="bg-green-500 hover:bg-green-500 text-white border-green-600 gap-1.5 py-1">
                <span className="w-2 h-2 rounded-full bg-white"></span>
                {t("time-slot-management.legend.adding", "Adding")}
              </Badge>
              <Badge className="bg-amber-500 hover:bg-amber-500 text-white border-amber-600 gap-1.5 py-1">
                <span className="w-2 h-2 rounded-full bg-white"></span>
                {t("time-slot-management.legend.removing", "Removing")}
              </Badge>
              <Badge
                variant="outline"
                className="bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-400 border-gray-300 dark:border-gray-700 gap-1.5 py-1"
              >
                <span className="w-2 h-2 rounded-full bg-gray-400"></span>
                {t("time-slot-management.legend.inactive", "Inactive")}
              </Badge>
            </div>
          </div>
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
