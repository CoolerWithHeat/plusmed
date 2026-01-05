"use client";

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
  const getSlotStyle = (slot: string) => {
    const isSelected = selectedSlots.includes(slot);
    const isAvailable = availableSlots.includes(slot);

    if (isSelected) {
      return "bg-primary text-primary-foreground border-primary shadow-lg scale-105";
    }

    if (isAvailable) {
      return "bg-destructive/10 text-destructive border-destructive/30 hover:bg-destructive/20 hover:border-destructive/50";
    }

    return "bg-muted/50 text-foreground border-muted hover:bg-primary/10 hover:border-primary/50";
  };

  return (
    <Card className="p-6 border-0 shadow-md">
      <div className="space-y-4">
        <div>
          <h3 className="text-lg font-semibold mb-4">Available Slots</h3>
          <div
            className="grid grid-cols-4 sm:grid-cols-5 md:grid-cols-6 lg:grid-cols-7 gap-2.5 max-h-[50vh] overflow-y-auto pr-2"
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
                  "h-14 rounded-lg transition-all active:scale-95 font-medium border-2",
                  getSlotStyle(slot)
                )}
                title={
                  availableSlots.includes(slot)
                    ? "Click to remove this slot"
                    : "Click to add this slot"
                }
              >
                <span className="text-sm">{slot}</span>
              </Button>
            ))}
          </div>
        </div>
      </div>
    </Card>
  );
}
