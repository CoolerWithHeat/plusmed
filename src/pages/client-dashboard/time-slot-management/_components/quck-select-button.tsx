"use client";

import { Check, Cloud, Copy, Moon, Sun, X } from "lucide-react";
import { useTranslation } from "react-i18next";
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
  const { t } = useTranslation();

  return (
    <Card className="p-4">
      <div className="space-y-3">
        <p className="text-sm font-medium text-muted-foreground">
          {t("time-slot-management.quick-select-options")}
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
            <span className="hidden sm:inline">
              {t("time-slot-management.select-all")}
            </span>
            <span className="sm:hidden">{t("time-slot-management.all")}</span>
          </Button>

          <Button
            variant="outline"
            size="sm"
            disabled={isDisabled}
            onClick={() => onQuickSelect("morning")}
            className="gap-2"
          >
            <Sun className="w-4 h-4" />
            <span className="hidden sm:inline">
              {t("time-slot-management.morning")}
            </span>
            <span className="sm:hidden">{t("time-slot-management.am")}</span>
          </Button>

          <Button
            variant="outline"
            size="sm"
            disabled={isDisabled}
            onClick={() => onQuickSelect("afternoon")}
            className="gap-2"
          >
            <Cloud className="w-4 h-4" />
            <span className="hidden sm:inline">
              {t("time-slot-management.afternoon")}
            </span>
            <span className="sm:hidden">{t("time-slot-management.pm")}</span>
          </Button>

          <Button
            variant="outline"
            size="sm"
            disabled={isDisabled}
            onClick={() => onQuickSelect("evening")}
            className="gap-2"
          >
            <Moon className="w-4 h-4" />
            <span className="hidden sm:inline">
              {t("time-slot-management.evening")}
            </span>
            <span className="sm:hidden">{t("time-slot-management.eve")}</span>
          </Button>

          <Button
            variant="outline"
            size="sm"
            disabled={isDisabled}
            onClick={() => onQuickSelect("clear")}
            className="gap-2"
          >
            <X className="w-4 h-4" />
            <span className="hidden sm:inline">
              {t("time-slot-management.clear")}
            </span>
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
            {t("time-slot-management.copy-previous-day")}
            <Badge variant="default" className="ml-2">
              {previousDaySlotsCount}
            </Badge>
          </Button>
        )}
      </div>
    </Card>
  );
}
