import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import {
  format,
  formatDistanceToNow,
  isThisWeek,
  isThisYear,
  isToday,
  isYesterday,
} from "date-fns";
import { Check, CheckCheck, VolumeX } from "lucide-react";

interface ConversationItemProps {
  name: string;
  avatar?: string;
  lastMessage: string;
  time: string | Date; // Changed to accept Date or string
  unreadCount?: number;
  isRead?: boolean;
  isActive?: boolean;
  isPinned?: boolean;
  isMuted?: boolean;
  isOnline?: boolean;
  typing?: boolean;
  onClick?: () => void;
}

export function ConversationItem({
  name,
  avatar,
  lastMessage,
  time,
  unreadCount = 0,
  isRead = true,
  isActive = false,
  isPinned = false,
  isMuted = false,
  isOnline = false,
  typing = false,
  onClick,
}: ConversationItemProps) {
  const initials = name
    .split(" ")
    .map((n) => n[0])
    .join("")
    .slice(0, 2);

  const formatTime = (dateInput: string | Date) => {
    const date =
      typeof dateInput === "string" ? new Date(dateInput) : dateInput;

    if (isToday(date)) {
      return format(date, "HH:mm");
    } else if (isYesterday(date)) {
      return "Yesterday";
    } else if (isThisWeek(date)) {
      return format(date, "EEE");
    } else if (isThisYear(date)) {
      return format(date, "MMM d");
    } else {
      return format(date, "dd.MM.yy");
    }
  };

  const formatRelativeTime = (dateInput: string | Date) => {
    const date =
      typeof dateInput === "string" ? new Date(dateInput) : dateInput;
    return formatDistanceToNow(date, { addSuffix: true });
  };

  const formattedTime = formatTime(time);
  const relativeTime = formatRelativeTime(time);

  return (
    <div
      onClick={onClick}
      className={cn(
        "flex items-center relative gap-3 p-3 cursor-pointer transition-all duration-200",
        "hover:bg-accent/50 active:bg-accent/70 dark:hover:bg-zinc-900/50 dark:active:bg-zinc-900/70",
        isActive &&
          "bg-accent dark:bg-zinc-800 dark:border dark:border-zinc-700",
        isPinned && "border-l-4 border-l-primary",
      )}
    >
      {isOnline && (
        <div className="absolute left-[54px] top-[45px] z-10">
          <div className="h-3 w-3 rounded-full bg-green-500 border-2 border-background" />
        </div>
      )}

      <div className="relative">
        <Avatar className="h-12 w-12 shrink-0 shadow-soft border border-border">
          <AvatarImage src={avatar} alt={name} />
          <AvatarFallback className="font-medium uppercase">
            {initials}
          </AvatarFallback>
        </Avatar>
      </div>

      <div className="flex-1 min-w-0 overflow-hidden block">
        <div className="flex items-start justify-between gap-2 mb-0.5">
          <h3 className="font-semibold text-foreground text-sm truncate flex-1">
            {name}
            {isMuted && (
              <span className="ml-2 text-muted-foreground text-xs">
                <VolumeX />
              </span>
            )}
          </h3>
          <div className="flex items-center gap-2 shrink-0">
            {isPinned && (
              <span className="text-muted-foreground" title="Pinned">
                📌
              </span>
            )}
            <time
              dateTime={typeof time === "string" ? time : time.toISOString()}
              title={relativeTime}
              className="text-xs text-muted-foreground shrink-0 whitespace-nowrap"
            >
              {formattedTime}
            </time>
          </div>
        </div>

        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-1.5 flex-1 min-w-0">
            {!typing && (
              <>
                {lastMessage?.startsWith("You:") ? (
                  <div className="flex items-center gap-1 shrink-0">
                    {isRead ? (
                      <CheckCheck className="h-4 w-4 text-primary shrink-0" />
                    ) : (
                      <Check className="h-4 w-4 text-muted-foreground shrink-0" />
                    )}
                    <span className="text-xs text-primary font-medium shrink-0">
                      You:
                    </span>
                  </div>
                ) : !isRead && unreadCount === 0 ? (
                  <div className="h-2 w-2 rounded-full bg-primary shrink-0" />
                ) : null}

                <p
                  className={cn(
                    "text-sm truncate flex-1 min-w-0",
                    !isRead &&
                      unreadCount === 0 &&
                      "font-semibold text-foreground",
                    isMuted && "text-muted-foreground",
                    unreadCount > 0 && "font-semibold text-foreground",
                  )}
                >
                  {typing ? (
                    <span className="text-primary italic">typing...</span>
                  ) : lastMessage?.startsWith("You:") ? (
                    lastMessage.replace("You: ", "")
                  ) : (
                    lastMessage
                  )}
                </p>
              </>
            )}

            {typing && (
              <p className="text-sm text-primary italic truncate flex-1">
                typing...
              </p>
            )}
          </div>

          <div className="flex items-center gap-1.5 shrink-0">
            {unreadCount > 0 && (
              <Badge
                className={cn(
                  "h-5 min-w-5 px-1.5 text-xs font-semibold rounded-full",
                  isMuted
                    ? "bg-muted text-muted-foreground"
                    : "bg-primary text-primary-foreground",
                )}
              >
                {unreadCount > 99 ? "99+" : unreadCount}
              </Badge>
            )}

            {isMuted && unreadCount === 0 && (
              <span className="text-muted-foreground" title="Muted">
                <VolumeX />
              </span>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
