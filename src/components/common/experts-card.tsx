import * as Separator from "@radix-ui/react-separator";
import { MessageCircleMore, MinusIcon, Phone, Star } from "lucide-react";
import { useTranslation } from "react-i18next";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { cn, formatNumberWithSpace } from "@/lib/utils";
import type { Doctor } from "@/types/doctor";
import { useAuthStore } from "../../stores/auth-store";
import { Button } from "../ui/button";

interface ExpertCardProps extends React.HTMLAttributes<HTMLDivElement> {
  expertInfo: Partial<Doctor>;
  actions: ExpertCardActions;
}

interface ExpertCardActions {
  onChat: (id: number) => void;
  onCall: (id: number) => void;
}

function LeaderBadge() {
  const { t } = useTranslation();
  return (
    <div className="absolute -top-3 -right-3 z-10">
      <div className="bg-primary text-white text-[9px] font-bold w-8 h-8 rounded-full shadow-lg flex items-center justify-center border-2 border-white dark:bg-background dark:border-background dark:text-primary">
        {t("common.leader", "Lider")}
      </div>
    </div>
  );
}

export function ExpertCard({
  expertInfo,
  actions,
  className,
  ...rest
}: ExpertCardProps) {
  const { t } = useTranslation();
  const isLeader = expertInfo?.isLeader;
  const {
    auth: { user },
  } = useAuthStore();

  return (
    <div
      {...rest}
      className={cn(
        "w-full min-w-[280px] rounded-xl bg-background cursor-pointer p-3 sm:p-4 shadow-sm",
        className
      )}
    >
      <div className="flex gap-3 ">
        <div className="relative shrink-0">
          {isLeader && <LeaderBadge />}
          <Avatar
            className={cn(
              "w-16 h-16 rounded-2xl",
              isLeader && "ring-2 ring-primary ring-offset-2"
            )}
          >
            <AvatarImage
              src={expertInfo?.profileImageUrl}
              alt={expertInfo?.fullName}
              className="object-cover"
            />
            <AvatarFallback className="rounded-2xl bg-gray-200 text-gray-600 font-medium">
              {expertInfo?.fullName
                ?.split(" ")
                .map((n) => n[0])
                .slice(0, 2)
                .join("")}
            </AvatarFallback>
          </Avatar>
        </div>
        <div className="flex-1 flex flex-col justify-center min-w-0">
          <div className="flex items-center justify-between gap-2">
            <h3
              className="text-base font-semibold text-gray-900 truncate dark:text-foreground"
              title={expertInfo.fullName}
            >
              {expertInfo?.fullName}
            </h3>
            <div className="flex items-center gap-1 text-red-500 font-semibold shrink-0">
              <span>{expertInfo?.rating}</span> <Star fill="red" size={14} />
            </div>
          </div>
          <Separator.Root
            orientation="horizontal"
            className="h-px bg-gray-200 w-full my-1 dark:bg-gray-600"
          />
          <div className="flex gap-1.5 text-xs">
            <span className="text-gray-500 shrink-0">
              {t("landing-parts.expert-card.direction")}
            </span>
            {expertInfo?.speciality?.map((el, index) => {
              if (!el || el === "") return <MinusIcon />;

              return (
                <span
                  key={index}
                  title={el}
                  className="font-medium text-gray-800 truncate dark:text-foreground"
                >
                  {el}
                </span>
              );
            })}
          </div>
          <div className="flex items-center justify-between mt-0.5 text-xs">
            <div className="flex gap-1.5">
              <span className="text-gray-500">
                {t("landing-parts.expert-card.experience")}
              </span>
              <span className="font-medium">
                {expertInfo?.experience} {t("common.year")}
              </span>
            </div>
            <div className="font-semibold text-gray-900 shrink-0">
              {formatNumberWithSpace(expertInfo?.fee || 0)}
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-3 mt-4">
        <Button
          variant="outline"
          onClick={(e) => {
            e.stopPropagation();
            if (!expertInfo?.id) return;
            actions?.onChat(expertInfo?.id);
            actions?.onChat(expertInfo?.id);
          }}
          disabled={user?.id === expertInfo?.id}
          className="flex items-center justify-center hover:text-primary hover:bg-background h-9 gap-2 bg-background rounded-lg border text-primary text-sm"
        >
          <MessageCircleMore size={14} />{" "}
          <span>{t("landing-parts.expert-card.chat")}</span>
        </Button>
        <Button
          variant="outline"
          onClick={(e) => {
            e.stopPropagation();
            if (!expertInfo?.id) return;
            actions?.onCall?.(expertInfo?.id);
          }}
          className="flex items-center justify-center hover:text-primary hover:bg-background h-9 bg-background border gap-2 rounded-lg text-primary text-sm"
        >
          <Phone size={14} className="text-primary fill-primary" />
          <span>{t("landing-parts.expert-card.call")}</span>
        </Button>
      </div>
    </div>
  );
}

interface ExpertCardSkeletonProps {
  className?: string;
}

export function ExpertCardSkeleton({ className }: ExpertCardSkeletonProps) {
  return (
    <div
      className={cn(
        "w-full min-w-[280px] rounded-xl bg-background p-3 sm:p-4 shadow-sm",
        className
      )}
    >
      <div className="flex gap-3 animate-pulse">
        <div className="w-16 h-16 rounded-2xl bg-gray-200 dark:bg-gray-600 shrink-0" />

        <div className="flex-1 min-w-0">
          <div className="flex items-center justify-between gap-2">
            <div className="h-4 w-32 bg-gray-200 dark:bg-gray-600 rounded" />
            <div className="h-4 w-10 bg-gray-200 dark:bg-gray-600 rounded" />
          </div>

          <Separator.Root
            orientation="horizontal"
            className="h-px bg-gray-200 dark:bg-gray-600 w-full my-1"
          />

          <div className="flex gap-2 mt-1">
            <div className="h-3 w-20 bg-gray-200 dark:bg-gray-600 rounded" />
            <div className="h-3 w-16 bg-gray-200 dark:bg-gray-600 rounded" />
          </div>

          <div className="flex items-center justify-between mt-1.5">
            <div className="h-3 w-24 bg-gray-200 dark:bg-gray-600 rounded" />
            <div className="h-4 w-16 bg-gray-200 dark:bg-gray-600 rounded" />
          </div>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-3 mt-4 animate-pulse">
        <div className="h-9 rounded-lg bg-gray-200 dark:bg-gray-600" />
        <div className="h-9 rounded-lg bg-gray-200 dark:bg-gray-600" />
      </div>
    </div>
  );
}
