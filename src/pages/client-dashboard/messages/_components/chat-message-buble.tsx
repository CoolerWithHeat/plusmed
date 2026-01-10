import {
  Check,
  CheckCheck,
  Copy,
  EditIcon,
  MoreVertical,
  Pause,
  Play,
  Reply,
  Send,
  Trash,
  X,
} from "lucide-react";
import { forwardRef, useCallback, useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Slider } from "@/components/ui/slider";
import { Textarea } from "@/components/ui/textarea"; // Assuming you have a Textarea component
import { useStompSocket } from "@/hooks/socket/use-general-socket";
import { cn } from "@/lib/utils";
import { useMessangerStore } from "@/stores/messanger-store";
import { useAuthStore } from "../../../../stores/auth-store";
import type { MessageType } from "../../../../types/_authenticated/messenger/message";

interface MessageBubbleProps {
  content?: string;
  time: string;
  isRead?: boolean;
  images?: string[];
  isAudio?: boolean;
  audioDuration?: string;
  onDelete?: (chatId: number, toUserId: number) => void;
  onReply?: (chatId: number) => void;
  onEdit?: (message: MessageType) => void;
  messageType?: string;
  fromUserId: number;
  toUserId: number;
  id: number;
  message: MessageType;
  onScrollToExactlyMessage: ({ chatId }: { chatId: number }) => void;
}

export const MessageBubble = forwardRef<HTMLDivElement, MessageBubbleProps>(
  (props, ref) => {
    const {
      content,
      time,
      isRead = false,
      images,
      isAudio = false,
      audioDuration = "0:00",
      onDelete,
      onEdit,
      messageType = "MESSAGE",
      fromUserId,
      toUserId,
      id,
      message,
      onScrollToExactlyMessage,
    } = props;

    const { t } = useTranslation();
    const [isPlaying, setIsPlaying] = useState(false);
    const [audioProgress, setAudioProgress] = useState([30]);
    const [showActions, setShowActions] = useState(false);
    const [isEditing, setIsEditing] = useState(false);
    const [editedContent, setEditedContent] = useState(content || "");
    const [isSaving, setIsSaving] = useState(false);
    const [isDeleting, setIsDeleting] = useState(false);

    const { setReplyMessage, replyId, setReplyId } = useMessangerStore();

    const {
      auth: { user },
    } = useAuthStore();
    const currentUserId = Number(user?.id);
    const isSent = Number(fromUserId) === currentUserId;

    const { client } = useStompSocket();

    const handleCopy = () => {
      if (content) {
        navigator.clipboard.writeText(content);
        toast.success("Copied to clipboard!");
      }
    };

    const { setStatus } = useMessangerStore();

    const handleReply = useCallback(() => {
      setReplyMessage(message);
    }, []);

    const handleDelete = (chatId: number, toUserId: number) => {
      // Start delete animation
      setIsDeleting(true);
      
      // Wait for animation to complete before actual deletion
      setTimeout(() => {
        onDelete?.(chatId, toUserId);
      }, 300); // Match animation duration
    };

    const handleEdit = (message: MessageType) => {
      setIsEditing(true);
      setEditedContent(message.message || "");
      onEdit?.(message);
    };

    const handleCancelEdit = () => {
      setIsEditing(false);
      setEditedContent(content || "");
    };

    const handleSaveEdit = async () => {
      if (!editedContent.trim() || editedContent === content) {
        setIsEditing(false);
        return;
      }

      try {
        if (!client) return;

        const editContent = JSON.stringify({
          id: message.chatId,
          chatStatus: "EDIT",
          message: editedContent,
          type: message.type,
        });

        client.publish({ destination: `/addOrReadMessage`, body: editContent });

        setIsSaving(true);

        const data = JSON.stringify({ page: 1, size: 30 });
        client.publish({ destination: `/chat/list`, body: data });

        setIsEditing(false);
      } catch (error) {
        toast.error("Failed to update message");
        console.error("Error updating message:", error);
      } finally {
        setStatus("UPDATE");
        setIsSaving(false);
      }
    };

    const handleKeyDown = (e: React.KeyboardEvent) => {
      if (e.key === "Enter" && !e.shiftKey) {
        e.preventDefault();
        handleSaveEdit();
      } else if (e.key === "Escape") {
        handleCancelEdit();
      }
    };

    useEffect(() => {
      const interval = setTimeout(() => {
        setReplyId(null);
      }, 1500);

      return () => clearInterval(interval);
    }, [replyId]);

    // Handle different message types
    const renderContent = () => {
      if (!content) return null;

      switch (messageType) {
        case "MESSAGE":
          return (
            <p className="text-sm leading-relaxed whitespace-pre-wrap break-words">
              {content}

              {/* Timestamp and read status - hidden during edit */}
              {!isEditing && (
                <div
                  className={cn(
                    "flex items-center justify-end gap-1 mt-1 px-1"
                    // isSent ? "flex-row-reverse" : "justify-start",
                  )}
                >
                  <span
                    className={cn(
                      "text-xs text-primary-foreground",
                      isSent
                        ? "text-primary-foreground"
                        : "text-muted-foreground"
                    )}
                  >
                    {time}
                  </span>
                  {/* {isSent &&
									(isRead ? (
										<CheckCheck className="h-3 w-3 text-primary-foreground" />
									) : (
										<Check className="h-3 w-3 text-primary-foreground" />
									))} */}
                </div>
              )}
            </p>
          );
        case "SYSTEM":
        case "NOTIFICATION":
          return (
            <div className="text-xs text-muted-foreground italic bg-muted/50 p-2 rounded">
              {content}

              {/* Timestamp and read status - hidden during edit */}
              {!isEditing && (
                <div
                  className={cn(
                    "flex items-center gap-1 mt-1 px-1",
                    isSent ? "flex-row-reverse" : "justify-start"
                  )}
                >
                  <span
                    className={cn(
                      "text-xs text-primary-foreground",
                      isSent
                        ? "text-primary-foreground"
                        : "text-muted-foreground"
                    )}
                  >
                    {time}
                  </span>
                  {isSent &&
                    (isRead ? (
                      <CheckCheck className="h-3 w-3 text-primary" />
                    ) : (
                      <Check className="h-3 w-3 text-muted-foreground" />
                    ))}
                </div>
              )}
            </div>
          );
        default:
          return (
            <p className="text-sm leading-relaxed whitespace-pre-wrap break-words">
              {content}

              {/* Timestamp and read status - hidden during edit */}
              {!isEditing && (
                <div
                  className={cn(
                    "flex items-center gap-1 mt-1 px-1",
                    isSent ? "flex-row-reverse" : "justify-start"
                  )}
                >
                  <span
                    className={cn(
                      "text-xs text-primary-foreground",
                      isSent
                        ? "text-primary-foreground"
                        : "text-muted-foreground"
                    )}
                  >
                    {time}
                  </span>
                  {isSent &&
                    (isRead ? (
                      <CheckCheck className="h-3 w-3 text-primary-foreground" />
                    ) : (
                      <Check className="h-3 w-3 text-primary-foreground" />
                    ))}
                </div>
              )}
            </p>
          );
      }
    };

    // Render edit mode
    const renderEditMode = () => {
      return (
        <div className="flex flex-col gap-2 w-full min-w-400">
          <Textarea
            value={editedContent}
            onChange={(e) => setEditedContent(e.target.value)}
            onKeyDown={handleKeyDown}
            className="min-h-[80px] resize-none bg-background"
            autoFocus
            disabled={isSaving}
          />
          <div className="flex items-center justify-end gap-2">
            <Button
              variant="outline"
              size="sm"
              onClick={handleCancelEdit}
              disabled={isSaving}
              className="h-8 px-3"
            >
              <X className="h-3.5 w-3.5 mr-1" />
              {t("payment.cancel")}
            </Button>
            <Button
              size="sm"
              onClick={handleSaveEdit}
              disabled={isSaving || !editedContent.trim()}
              className="h-8 px-3"
            >
              {isSaving ? (
                <>Saving...</>
              ) : (
                <>
                  <Send className="h-3.5 w-3.5 mr-1" />
                  {t("creditCards.save")}
                </>
              )}
            </Button>
          </div>
        </div>
      );
    };

    // If it's a system/notification message, render differently
    if (messageType === "SYSTEM" || messageType === "NOTIFICATION") {
      return (
        <div className="flex justify-center my-2">
          <div className="p-1 text-xs text-muted-foreground bg-muted rounded-full">
            {content}
          </div>
        </div>
      );
    }

    return (
      <div
        className={cn(
          "group flex flex-col max-w-full md:max-w-[100%] animate-fade-in relative p-1",
          isSent ? "items-end ml-auto" : "items-start mr-auto",
          replyId === message.chatId ? "bg-red-500/15" : "null",
          "transition-all duration-300",
          isDeleting && "animate-out fade-out-0 slide-out-to-right-10 opacity-0 scale-95 h-0 overflow-hidden"
        )}
        onMouseEnter={() => !isEditing && setShowActions(true)}
        onMouseLeave={() => !isEditing && setShowActions(false)}
        ref={ref}
      >
        <div className="flex items-end">
          <div className="space-y-1">
            <div className="flex items-end gap-1">
              {/* Actions for received messages */}
              {!isSent && !isEditing && (
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button
                      variant="ghost"
                      size="icon"
                      className={cn(
                        "h-6 w-6 rounded-full opacity-0 transition-opacity hover:bg-accent",
                        showActions && "opacity-100"
                      )}
                    >
                      <MoreVertical className="h-3.5 w-3.5 text-muted-foreground" />
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="start" className="w-40">
                    <DropdownMenuItem onClick={() => handleReply()}>
                      <Reply className="h-4 w-4 mr-2" />
                      Reply
                    </DropdownMenuItem>
                    {content && (
                      <DropdownMenuItem onClick={handleCopy}>
                        <Copy className="h-4 w-4 mr-2" />
                        {t("share.copy")}
                      </DropdownMenuItem>
                    )}
                  </DropdownMenuContent>
                </DropdownMenu>
              )}
              {/* Message bubble / Edit mode */}

              <div
                className={cn(
                  "rounded-2xl p-2 transition-all duration-200 min-w-[200px]",
                  isEditing
                    ? "bg-background border border-input shadow-sm w-full"
                    : isSent
                    ? "bg-primary text-primary-foreground rounded-br-xs"
                    : "bg-muted text-foreground rounded-bl-xs"
                )}
              >
                {isEditing ? (
                  renderEditMode()
                ) : (
                  <>
                    {message.replyId ? (
                      <div
                        className={cn(
                          "p-2 rounded-lg w-full cursor-pointer mb-2 border-l-4",
                          isSent
                            ? "bg-white/15 border-white/40"
                            : "bg-muted/50 border-primary/60"
                        )}
                        onClick={() =>
                          onScrollToExactlyMessage({
                            chatId: message.replyId as number,
                          })
                        }
                      >
                        {message.replyFullName && (
                          <div
                            className={cn(
                              "font-semibold text-xs mb-1",
                              isSent ? "text-white" : "text-primary"
                            )}
                          >
                            {message.replyFullName}
                          </div>
                        )}
                        <div className="text-sm opacity-80 line-clamp-2">
                          {message.replyMessage}
                        </div>
                      </div>
                    ) : null}
                    {renderContent()}

                    {/* Images */}
                    {images && images.length > 0 && (
                      <div
                        className={cn(
                          "grid gap-2 mt-3",
                          images.length > 1 && "grid-cols-2"
                        )}
                      >
                        {images.map((img, idx) => (
                          <img
                            key={idx}
                            src={img}
                            alt="Attachment"
                            className="rounded-lg w-full h-32 object-cover cursor-pointer hover:opacity-90 transition-opacity"
                            onClick={() => window.open(img, "_blank")}
                          />
                        ))}
                      </div>
                    )}

                    {/* Audio player */}
                    {isAudio && (
                      <div className="flex items-center gap-3 min-w-[200px] mt-2">
                        <button
                          type="button"
                          onClick={() => setIsPlaying(!isPlaying)}
                          className={cn(
                            "h-8 w-8 rounded-full flex items-center justify-center shrink-0 transition-colors",
                            isSent
                              ? "bg-primary-foreground/20 hover:bg-primary-foreground/30"
                              : "bg-primary/20 hover:bg-primary/30"
                          )}
                        >
                          {isPlaying ? (
                            <Pause
                              className={cn(
                                "h-4 w-4",
                                isSent
                                  ? "text-primary-foreground"
                                  : "text-primary"
                              )}
                            />
                          ) : (
                            <Play
                              className={cn(
                                "h-4 w-4 ml-0.5",
                                isSent
                                  ? "text-primary-foreground"
                                  : "text-primary"
                              )}
                            />
                          )}
                        </button>
                        <div className="flex-1">
                          <Slider
                            value={audioProgress}
                            onValueChange={setAudioProgress}
                            max={100}
                            step={1}
                            className={cn(
                              "w-full",
                              isSent
                                ? "[&_[role=slider]]:bg-primary-foreground [&_.bg-primary]:bg-primary-foreground"
                                : ""
                            )}
                          />
                        </div>
                        <span
                          className={cn(
                            "text-xs shrink-0",
                            isSent
                              ? "text-primary-foreground/80"
                              : "text-muted-foreground"
                          )}
                        >
                          {audioDuration}
                        </span>
                      </div>
                    )}
                  </>
                )}
              </div>

              {/* Actions for sent messages */}
            </div>
          </div>
          {isSent && !isEditing && (
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button
                  variant="ghost"
                  size="icon"
                  className={cn(
                    "h-6 w-6 rounded-full opacity-0 transition-opacity hover:bg-accent",
                    showActions && "opacity-100"
                  )}
                >
                  <MoreVertical className="h-3.5 w-3.5 text-muted-foreground" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-44">
                {content && (
                  <DropdownMenuItem
                    className="cursor-pointer"
                    onClick={handleCopy}
                  >
                    <Copy className="h-4 w-4 mr-2" />
                    {t("share.copy")}
                  </DropdownMenuItem>
                )}

                {content && (
                  <DropdownMenuItem
                    className="cursor-pointer"
                    onClick={() => handleEdit(message)}
                  >
                    <EditIcon className="h-4 w-4 mr-2" />
                    {t("creditCards.edit")}
                  </DropdownMenuItem>
                )}

                <DropdownMenuSeparator />
                <Button
                  onClick={() => handleDelete(id, toUserId)}
                  variant="destructive"
                  className="w-full cursor-pointer flex h-8 items-center justify-start gap-0 font-semibold pl-2"
                >
                  <Trash className="h-4 w-4 mr-2" />
                  <span>{t("creditCards.delete")}</span>
                </Button>
              </DropdownMenuContent>
            </DropdownMenu>
          )}
        </div>
      </div>
    );
  }
);
