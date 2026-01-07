"use client";

import { Loader2, Save, Trash2 } from "lucide-react";
import { useTranslation } from "react-i18next";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

interface BulkActionButtonsProps {
  onSave: () => void;
  onDelete: () => void;
  slotsToSaveCount: number;
  slotsToDeleteCount: number;
  isSaving: boolean;
  isDeleting: boolean;
}

export function BulkActionButtons({
  onSave,
  onDelete,
  slotsToSaveCount,
  slotsToDeleteCount,
  isSaving,
  isDeleting,
}: BulkActionButtonsProps) {
  const { t } = useTranslation();
  const isLoading = isSaving || isDeleting;

  return (
    <div className="grid grid-cols-2 gap-3">
      <Button
        variant="outline"
        size="lg"
        disabled={slotsToDeleteCount === 0 || isLoading}
        onClick={onDelete}
        className="gap-2 bg-transparent"
      >
        {isDeleting ? (
          <Loader2 className="w-4 h-4 animate-spin" />
        ) : (
          <Trash2 className="w-4 h-4" />
        )}
        <span>{t("time-slot-management.remove-slots")}</span>
        {slotsToDeleteCount > 0 && (
          <Badge variant="default" className="ml-1">
            {slotsToDeleteCount}
          </Badge>
        )}
      </Button>

      <Button
        size="lg"
        disabled={slotsToSaveCount === 0 || isLoading}
        onClick={onSave}
        className="gap-2"
      >
        {isSaving ? (
          <Loader2 className="w-4 h-4 animate-spin" />
        ) : (
          <Save className="w-4 h-4" />
        )}
        <span>{t("time-slot-management.add-slots")}</span>
        {slotsToSaveCount > 0 && (
          <Badge variant="outline" className="ml-1  bg-white dark:bg-gray-800">
            {slotsToSaveCount}
          </Badge>
        )}
      </Button>
    </div>
  );
}
