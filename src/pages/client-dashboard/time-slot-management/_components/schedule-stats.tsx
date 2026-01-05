import { BarChart3, Briefcase, Clock } from "lucide-react";
import { useTranslation } from "react-i18next";
import { Card } from "@/components/ui/card";

interface ScheduleStatsProps {
  totalSlots: number;
  availableCount: number;
  selectedCount: number;
}

export function ScheduleStats({
  totalSlots,
  availableCount,
  selectedCount,
}: ScheduleStatsProps) {
  const { t } = useTranslation();
  const pendingCount = selectedCount;

  const stats = [
    {
      label: t("time-slot-management.total-slots"),
      value: totalSlots,
      icon: Clock,
      color: "bg-blue-500/10 text-blue-600 dark:text-blue-400",
    },
    {
      label: t("time-slot-management.available"),
      value: availableCount,
      icon: Briefcase,
      color: "bg-green-500/10 text-green-600 dark:text-green-400",
    },
    {
      label: t("time-slot-management.pending-changes"),
      value: pendingCount,
      icon: BarChart3,
      color: "bg-amber-500/10 text-amber-600 dark:text-amber-400",
    },
  ];

  return (
    <div className="grid grid-cols-1 gap-3">
      {stats.map((stat) => {
        const Icon = stat.icon;
        return (
          <Card
            key={stat.label}
            className="p-4 transition-colors hover:bg-muted/50"
          >
            <div className="flex items-start justify-between">
              <div>
                <p className="text-xs font-medium text-muted-foreground uppercase tracking-wider mb-1">
                  {stat.label}
                </p>
                <p className="text-2xl font-bold">
                  {typeof stat.value === "number"
                    ? stat.value === 0
                      ? "-"
                      : stat.value
                    : stat.value}
                </p>
              </div>
              <div className={cn("p-2.5 rounded-lg", stat.color)}>
                <Icon className="w-5 h-5" />
              </div>
            </div>
          </Card>
        );
      })}
    </div>
  );
}

function cn(...classes: (string | undefined | null | false)[]): string {
  return classes.filter(Boolean).join(" ");
}
