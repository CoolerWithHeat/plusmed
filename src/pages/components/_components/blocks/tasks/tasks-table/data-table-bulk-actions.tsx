import type { Table } from "@tanstack/react-table";
import { ArrowUpDown, CircleArrowUp, Download, Trash2 } from "lucide-react";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import { toast } from "sonner";
import { DataTableBulkActions as BulkActionsToolbar } from "@/components/data-table";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { sleep } from "@/lib/utils";
import { priorities, statuses } from "./data";
import type { Task } from "./data/schema";
import { TasksMultiDeleteDialog } from "./tasks-multi-delete-dialog";

type DataTableBulkActionsProps<TData> = {
  table: Table<TData>;
};

export function DataTableBulkActions<TData>({
  table,
}: DataTableBulkActionsProps<TData>) {
  const { t } = useTranslation();
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);
  const selectedRows = table.getFilteredSelectedRowModel().rows;

  const handleBulkStatusChange = (status: string) => {
    const selectedTasks = selectedRows.map((row) => row.original as Task);
    toast.promise(sleep(2000), {
      loading: t("tasks.updatingStatus"),
      success: () => {
        table.resetRowSelection();
        const key =
          selectedTasks.length > 1
            ? "tasks.statusUpdatedPlural"
            : "tasks.statusUpdated";
        return t(key, { status, count: selectedTasks.length });
      },
      error: t("tasks.error"),
    });
    table.resetRowSelection();
  };

  const handleBulkPriorityChange = (priority: string) => {
    const selectedTasks = selectedRows.map((row) => row.original as Task);
    toast.promise(sleep(2000), {
      loading: t("tasks.updatingPriority"),
      success: () => {
        table.resetRowSelection();
        const key =
          selectedTasks.length > 1
            ? "tasks.priorityUpdatedPlural"
            : "tasks.priorityUpdated";
        return t(key, { priority, count: selectedTasks.length });
      },
      error: t("tasks.error"),
    });
    table.resetRowSelection();
  };

  const handleBulkExport = () => {
    const selectedTasks = selectedRows.map((row) => row.original as Task);
    toast.promise(sleep(2000), {
      loading: t("tasks.exportingTasks"),
      success: () => {
        table.resetRowSelection();
        const key =
          selectedTasks.length > 1 ? "tasks.exportedPlural" : "tasks.exported";
        return t(key, { count: selectedTasks.length });
      },
      error: t("tasks.error"),
    });
    table.resetRowSelection();
  };

  return (
    <>
      <BulkActionsToolbar table={table} entityName="task">
        <DropdownMenu>
          <Tooltip>
            <TooltipTrigger asChild>
              <DropdownMenuTrigger asChild>
                <Button
                  variant="outline"
                  size="icon"
                  className="size-8"
                  aria-label={t("tasks.updateStatus")}
                  title={t("tasks.updateStatus")}
                >
                  <CircleArrowUp />
                  <span className="sr-only">{t("tasks.updateStatus")}</span>
                </Button>
              </DropdownMenuTrigger>
            </TooltipTrigger>
            <TooltipContent>
              <p>{t("tasks.updateStatus")}</p>
            </TooltipContent>
          </Tooltip>
          <DropdownMenuContent sideOffset={14}>
            {statuses.map((status) => (
              <DropdownMenuItem
                key={status.value}
                defaultValue={status.value}
                onClick={() => handleBulkStatusChange(status.value)}
              >
                {status.icon && (
                  <status.icon className="text-muted-foreground size-4" />
                )}
                {t(`tasks.statuses.${status.value}`)}
              </DropdownMenuItem>
            ))}
          </DropdownMenuContent>
        </DropdownMenu>

        <DropdownMenu>
          <Tooltip>
            <TooltipTrigger asChild>
              <DropdownMenuTrigger asChild>
                <Button
                  variant="outline"
                  size="icon"
                  className="size-8"
                  aria-label={t("tasks.updatePriority")}
                  title={t("tasks.updatePriority")}
                >
                  <ArrowUpDown />
                  <span className="sr-only">{t("tasks.updatePriority")}</span>
                </Button>
              </DropdownMenuTrigger>
            </TooltipTrigger>
            <TooltipContent>
              <p>{t("tasks.updatePriority")}</p>
            </TooltipContent>
          </Tooltip>
          <DropdownMenuContent sideOffset={14}>
            {priorities.map((priority) => (
              <DropdownMenuItem
                key={priority.value}
                defaultValue={priority.value}
                onClick={() => handleBulkPriorityChange(priority.value)}
              >
                {priority.icon && (
                  <priority.icon className="text-muted-foreground size-4" />
                )}
                {t(`tasks.priorities.${priority.value}`)}
              </DropdownMenuItem>
            ))}
          </DropdownMenuContent>
        </DropdownMenu>

        <Tooltip>
          <TooltipTrigger asChild>
            <Button
              variant="outline"
              size="icon"
              onClick={() => handleBulkExport()}
              className="size-8"
              aria-label={t("tasks.exportTasks")}
              title={t("tasks.exportTasks")}
            >
              <Download />
              <span className="sr-only">{t("tasks.exportTasks")}</span>
            </Button>
          </TooltipTrigger>
          <TooltipContent>
            <p>{t("tasks.exportTasks")}</p>
          </TooltipContent>
        </Tooltip>

        <Tooltip>
          <TooltipTrigger asChild>
            <Button
              variant="destructive"
              size="icon"
              onClick={() => setShowDeleteConfirm(true)}
              className="size-8"
              aria-label={t("tasks.deleteSelectedTasks")}
              title={t("tasks.deleteSelectedTasks")}
            >
              <Trash2 />
              <span className="sr-only">{t("tasks.deleteSelectedTasks")}</span>
            </Button>
          </TooltipTrigger>
          <TooltipContent>
            <p>{t("tasks.deleteSelectedTasks")}</p>
          </TooltipContent>
        </Tooltip>
      </BulkActionsToolbar>

      <TasksMultiDeleteDialog
        open={showDeleteConfirm}
        onOpenChange={setShowDeleteConfirm}
        table={table}
      />
    </>
  );
}
