import { X } from "lucide-react";
import { Button } from "@/components";
import { cn } from "@/lib/utils";
import { useMessangerStore } from "@/stores/messanger-store";
import { useAuthStore } from "@/stores/auth-store";

export function ReplyPreview() {
  const { replyMessage, clearReplyMessage } = useMessangerStore();
  const {
    auth: { user },
  } = useAuthStore();

  // Determine whose name to show - the sender of the message being replied to
  const senderName =
    replyMessage?.fromUserId === Number(user?.id)
      ? "You"
      : replyMessage?.fromFullName;

  return (
    <div
      className={cn(
        "px-4 py-3 border-l-4 text-sm",
        "bg-muted/50 border-primary",
        "flex items-center justify-between gap-3"
      )}
    >
      <div className="flex-1 min-w-0">
        <div className="font-semibold text-primary mb-1">{senderName}</div>
        <div className="truncate opacity-70 text-xs">
          {replyMessage?.message || "Deleted message"}
        </div>
      </div>
      <Button
        role="button"
        variant="ghost"
        size="icon"
        className="h-8 w-8 shrink-0 hover:bg-muted"
        onClick={clearReplyMessage}
      >
        <X className="size-4" />
      </Button>
    </div>
  );
}
