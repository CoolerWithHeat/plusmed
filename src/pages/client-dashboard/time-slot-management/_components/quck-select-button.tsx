"use client";

import { Check, Cloud, Copy, Moon, Sun, X } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

interface QuickSelectButtonsProps {
  onQuickSelect: (
    type: "all" | "clear" | "morning" | "afternoon" | "evening"
  ) => void;
  onCopyPreviousDay?: () => void;
  isDisabled: boolean;
  previousDaySlotsCount: number;
}

export function QuickSelectButtons({
  onQuickSelect,
  onCopyPreviousDay,
  isDisabled,
  previousDaySlotsCount,
}: QuickSelectButtonsProps) {
  return (
    <Card className="p-4 border-0 shadow-md">
      <div className="space-y-3">
        <p className="text-sm font-medium text-muted-foreground">
          Quick Select Options
        </p>
        <div className="grid grid-cols-2 sm:grid-cols-5 gap-2">
          <Button
            variant="outline"
            size="sm"
            disabled={isDisabled}
            onClick={() => onQuickSelect("all")}
            className="gap-2"
          >
            <Check className="w-4 h-4" />
            <span className="hidden sm:inline">Select All</span>
            <span className="sm:hidden">All</span>
          </Button>

          <Button
            variant="outline"
            size="sm"
            disabled={isDisabled}
            onClick={() => onQuickSelect("morning")}
            className="gap-2"
          >
            <Sun className="w-4 h-4" />
            <span className="hidden sm:inline">Morning</span>
            <span className="sm:hidden">AM</span>
          </Button>

          <Button
            variant="outline"
            size="sm"
            disabled={isDisabled}
            onClick={() => onQuickSelect("afternoon")}
            className="gap-2"
          >
            <Cloud className="w-4 h-4" />
            <span className="hidden sm:inline">Afternoon</span>
            <span className="sm:hidden">PM</span>
          </Button>

          <Button
            variant="outline"
            size="sm"
            disabled={isDisabled}
            onClick={() => onQuickSelect("evening")}
            className="gap-2"
          >
            <Moon className="w-4 h-4" />
            <span className="hidden sm:inline">Evening</span>
            <span className="sm:hidden">Eve</span>
          </Button>

          <Button
            variant="outline"
            size="sm"
            disabled={isDisabled}
            onClick={() => onQuickSelect("clear")}
            className="gap-2"
          >
            <X className="w-4 h-4" />
            <span className="hidden sm:inline">Clear</span>
          </Button>
        </div>

        {onCopyPreviousDay && previousDaySlotsCount > 0 && (
          <Button
            variant="secondary"
            size="sm"
            disabled={isDisabled}
            onClick={onCopyPreviousDay}
            className="w-full gap-2 justify-center"
          >
            <Copy className="w-4 h-4" />
            Copy Previous Day
            <Badge variant="default" className="ml-2">
              {previousDaySlotsCount}
            </Badge>
          </Button>
        )}
      </div>
    </Card>
  );
}
