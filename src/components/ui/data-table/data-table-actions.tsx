import type { Row } from "@tanstack/react-table";
import type { LucideIcon } from "lucide-react";
import { MoreVerticalIcon } from "lucide-react";
import { useTranslation } from "react-i18next";
import { Button } from "../button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "../dropdown-menu";

export interface DataTableAction<T> {
  label: string;
  icon: LucideIcon;
  onClick: (row: T, index?: number) => void;
  variant?: "default" | "destructive";
}

interface DataTableActionsProps<T> {
  row: Row<T>;
  actions: DataTableAction<T>[];
  variant?: "inline" | "dropdown";
}

export const DataTableActions = <T,>({
  row,
  actions,
  variant = "inline",
}: DataTableActionsProps<T>) => {
  const { t } = useTranslation();

  if (variant === "dropdown") {
    return (
      <DropdownMenu>
        <DropdownMenuTrigger onClick={(e) => e.stopPropagation()} asChild>
          <Button
            variant="ghost"
            size="icon"
            className="h-8 w-8 rounded-sm"
            type="button"
          >
            <MoreVerticalIcon className="h-4 w-4" />
            <span className="sr-only">{t("common.openMenu")}</span>
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end">
          {actions.map((action, index) => {
            const Icon = action.icon;
            return (
              <DropdownMenuItem
                key={index}
                onClick={(e) => {
                  e.preventDefault();
                  e.stopPropagation();

                  action.onClick(row.original, row.index);
                }}
                className={
                  action.variant === "destructive"
                    ? "text-destructive focus:text-destructive"
                    : ""
                }
              >
                <Icon className="mr-2 h-4 w-4" />
                {action.label}
              </DropdownMenuItem>
            );
          })}
        </DropdownMenuContent>
      </DropdownMenu>
    );
  }

  return (
    <div className="flex items-center gap-3">
      {actions.map((action, index) => {
        const Icon = action.icon;
        const isDestructive = action.variant === "destructive";
        return (
          <Button
            key={index}
            onClick={(e) => {
              e.preventDefault();
              e.stopPropagation();
              action.onClick(row.original);
            }}
            size="icon"
            className={
              isDestructive
                ? "size-9 cursor-pointer rounded-full text-destructive hover:bg-destructive/10 hover:text-destructive"
                : "cursor-pointer rounded-full text-primary hover:bg-primary/10 hover:text-primary"
            }
            variant="outline"
            type="button"
          >
            <Icon />
          </Button>
        );
      })}
    </div>
  );
};
