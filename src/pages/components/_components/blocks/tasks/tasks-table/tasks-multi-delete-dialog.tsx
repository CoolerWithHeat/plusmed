import type { Table } from "@tanstack/react-table";
import { AlertTriangle } from "lucide-react";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import { toast } from "sonner";
import { ConfirmDialog } from "@/components/confirm-dialog";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { sleep } from "@/lib/utils";

type TaskMultiDeleteDialogProps<TData> = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  table: Table<TData>;
};

const CONFIRM_WORD = "DELETE";

export function TasksMultiDeleteDialog<TData>({
  open,
  onOpenChange,
  table,
}: TaskMultiDeleteDialogProps<TData>) {
  const { t } = useTranslation();
  const [value, setValue] = useState("");

  const CONFIRM_WORD = t("tasks.confirmWord");
  const selectedRows = table.getFilteredSelectedRowModel().rows;

  const handleDelete = () => {
    if (value.trim() !== CONFIRM_WORD) {
      toast.error(t("tasks.typeToConfirm", { word: CONFIRM_WORD }));
      return;
    }

    onOpenChange(false);

    toast.promise(sleep(2000), {
      loading: t("tasks.deletingTasks"),
      success: () => {
        table.resetRowSelection();
        const key =
          selectedRows.length > 1 ? "tasks.deletedTasks" : "tasks.deletedTask";
        return t(key, { count: selectedRows.length });
      },
      error: t("tasks.error"),
    });
  };

  return (
    <ConfirmDialog
      open={open}
      onOpenChange={onOpenChange}
      handleConfirm={handleDelete}
      disabled={value.trim() !== CONFIRM_WORD}
      title={
        <span className="text-destructive">
          <AlertTriangle
            className="stroke-destructive me-1 inline-block"
            size={18}
          />{" "}
          {t(
            selectedRows.length > 1
              ? "tasks.deleteTasksPlural"
              : "tasks.deleteTasksTitle",
            { count: selectedRows.length }
          )}
        </span>
      }
      desc={
        <div className="space-y-4">
          <p className="mb-2">
            {t("tasks.deleteConfirmMessage")} <br />
            {t("tasks.actionCannotBeUndone")}
          </p>

          <Label className="my-4 flex flex-col items-start gap-1.5">
            <span className="">
              {t("tasks.confirmByTyping", { word: CONFIRM_WORD })}
            </span>
            <Input
              value={value}
              onChange={(e) => setValue(e.target.value)}
              placeholder={t("tasks.typeToConfirmPlaceholder", {
                word: CONFIRM_WORD,
              })}
            />
          </Label>

          <Alert variant="destructive">
            <AlertTitle>{t("tasks.warning")}</AlertTitle>
            <AlertDescription>
              {t("tasks.operationCannotBeRolledBack")}
            </AlertDescription>
          </Alert>
        </div>
      }
      confirmText={t("tasks.delete")}
      destructive
    />
  );
}
