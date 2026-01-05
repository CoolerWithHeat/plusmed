"use client";

import { Loader2, Save, Trash2 } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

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
  const isLoading = isSaving || isDeleting;

  return (
    <Card className="p-4 border-0 shadow-md">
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
          <span>Remove Slots</span>
          {slotsToDeleteCount > 0 && (
            <Badge variant="secondary" className="ml-auto">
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
          <span>Add Slots</span>
          {slotsToSaveCount > 0 && (
            <Badge variant="secondary" className="ml-auto">
              {slotsToSaveCount}
            </Badge>
          )}
        </Button>
      </div>
    </Card>
  );
}
