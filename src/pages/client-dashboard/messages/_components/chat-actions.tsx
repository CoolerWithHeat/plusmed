import {
  BanIcon,
  CircleDollarSign,
  EllipsisVertical,
  Shield,
} from "lucide-react";
import { useCallback } from "react";
import { useTranslation } from "react-i18next";
import { toast } from "sonner";
import {
  Button,
  Dialog,
  DialogContent,
  DialogTrigger,
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components";
import { useConfirm } from "@/contexts/confirm-modal/confirm-provider";
import { cn } from "@/lib/utils";
import { ConfirmationStep } from "@/pages/main-landing/pages/specialist-profile/_components/appointment-steps";
import { MessagesService } from "@/services/_authenticated/messages";
import type { ConversationItem } from "@/types/_authenticated/messenger/chat";

const { useSpam } = new MessagesService();

export const ChatActions = ({
  conversationItem,
}: {
  conversationItem: ConversationItem;
}) => {
  const { t } = useTranslation();

  const chatActions = [
    {
      label: "cash_to_chat",
      title: "Pay for chat",
      description: "Continue conversation with payment",
      icon: CircleDollarSign,
      isDisabled: false,
      variant: "default" as const,
    },
    {
      label: "spam",
      title: t("Spam"),
      description: t("Mark this user as spam"),
      icon: BanIcon,
      isDisabled: false,
      variant: "destructive" as const,
    },
  ];

  const { data: spamResponse, mutateAsync } = useSpam();

  const confirm = useConfirm();

  const handleActionClick = (actionLabel: string) => {
    if (actionLabel === "spam") {
      confirm({
        title: t("Spam"),
        body: t("Mark this user as spam"),
        actionButton: t("common.delete"),
        cancelButton: t("common.back"),
        cancelActionDisabled: false,
      }).then(() => onDelete());
    }
    console.log(`Action clicked: ${actionLabel}`);
  };

  const onDelete = useCallback(() => {
    mutateAsync(
      {
        chatId: "79978520",
        toUserId: conversationItem.id as unknown as string,
        reason: "",
        type: "CHAT_GROUP",
      },
      {
        onSuccess() {
          toast.success(spamResponse?.message);
        },
      },
    );
  }, []);

  return (
    <Popover>
      <PopoverTrigger asChild>
        <Button
          variant="ghost"
          size="icon"
          className="h-9 w-9 rounded-full hover:bg-muted/50 transition-all duration-200"
          aria-label="Chat actions"
        >
          <EllipsisVertical className="size-5 text-muted-foreground" />
        </Button>
      </PopoverTrigger>
      <PopoverContent
        className="w-64 p-0 shadow-lg border border-border rounded-xl overflow-hidden"
        side="bottom"
        align="end"
        sideOffset={8}
        collisionPadding={16}
      >
        {/* Header */}
        <div className="px-4 py-3 border-b border-border bg-muted/30">
          <h3 className="font-semibold text-sm text-foreground">
            {t("common.actions")}
          </h3>
          <p className="text-xs text-muted-foreground mt-0.5">
            Manage chat and user settings
          </p>
        </div>

        {/* Actions List */}
        <div className="p-2">
          {chatActions.map((action) => {
            if (action.label === "cash_to_chat") {
              return (
                <Dialog key={action.label}>
                  <DialogTrigger asChild>
                    <button
                      className={cn(
                        "w-full flex items-start gap-3 p-3 rounded-lg",
                        "hover:bg-muted/50 transition-colors duration-150",
                        "focus:outline-none focus:ring-2 focus:ring-primary/20 focus:ring-offset-1",
                        action.isDisabled &&
                          "opacity-50 cursor-not-allowed hover:bg-transparent",
                      )}
                      type="button"
                      disabled={action.isDisabled}
                    >
                      <div
                        className={cn(
                          "p-2 rounded-md",
                          action.variant === "default" &&
                            "bg-primary/10 text-primary",
                        )}
                      >
                        <action.icon className="size-4" />
                      </div>
                      <div className="flex-1 text-left">
                        <span className={cn("text-sm font-medium block")}>
                          {action.title}
                        </span>
                        <span className="text-xs text-muted-foreground mt-0.5">
                          {action.description}
                        </span>
                      </div>
                    </button>
                  </DialogTrigger>
                  <DialogContent className="sm:max-w-md">
                    <ConfirmationStep />
                  </DialogContent>
                </Dialog>
              );
            }

            if (action.label === "spam") {
              return (
                <Dialog key={action.label}>
                  <DialogTrigger asChild>
                    <button
                      type="button"
                      key={action.label}
                      className={cn(
                        "w-full flex items-start gap-3 p-3 rounded-lg",
                        "hover:bg-muted/50 transition-colors duration-150",
                        "focus:outline-none focus:ring-2 focus:ring-primary/20 focus:ring-offset-1",
                        action.isDisabled &&
                          "opacity-50 cursor-not-allowed hover:bg-transparent",
                      )}
                      onClick={() => handleActionClick(action.label)}
                      disabled={action.isDisabled}
                    >
                      <div
                        className={cn(
                          "p-2 rounded-md",
                          action.variant === "default" &&
                            "bg-primary/10 text-primary",
                        )}
                      >
                        <action.icon className="size-4" />
                      </div>
                      <div className="flex-1 text-left">
                        <span className={cn("text-sm font-medium block")}>
                          {action.title}
                        </span>
                        <span className="text-xs text-muted-foreground mt-0.5">
                          {action.description}
                        </span>
                      </div>
                    </button>
                  </DialogTrigger>
                  <DialogContent></DialogContent>
                </Dialog>
              );
            }

            return null;
          })}
        </div>

        <div className="px-4 py-3 border-t border-border bg-muted/20">
          <div className="flex items-center gap-2 text-xs text-muted-foreground">
            <Shield className="size-4" />
            <span>Your safety is important to us</span>
          </div>
        </div>
      </PopoverContent>
    </Popover>
  );
};
