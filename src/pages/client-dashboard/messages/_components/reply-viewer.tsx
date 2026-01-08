import { X } from "lucide-react";
import { Button } from "@/components";
import { cn } from "@/lib/utils";
import { useMessangerStore } from "@/stores/messanger-store";

export function ReplyPreview() {
    const { replyMessage, clearReplyMessage } = useMessangerStore();

    return (
        <div
            className={cn(
                "px-3 py-2 rounded-sm border-l-4 text-xs",
                "bg-muted border-primary",
                "flex items-center justify-between",
            )}
        >
            <div>
                <div className="font-semibold opacity-80 mb-1">
                    Reply to user {replyMessage?.toFullName}
                </div>
                <div className="truncate opacity-70">
                    {replyMessage?.message || "Deleted message"}
                </div>
            </div>
            <Button
                role="button"
                className="p-0 px-2 py-2 h-fit rounded-md"
                onClick={clearReplyMessage}
            >
                <X className="text-primary-foreground size-4" />
            </Button>
        </div>
    );
}
