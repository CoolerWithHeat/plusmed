import { PanelLeftOpen, PanelRightOpen } from "lucide-react";
import { useCallback, useEffect, useMemo, useRef } from "react";
import { toast } from "sonner";
import { Button } from "@/components";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { useConfirm } from "@/contexts/confirm-modal/confirm-provider";
import { ChatActionsEnum } from "@/enums/chat-enum";
import { useStompSocket } from "@/hooks/socket/use-general-socket";
import { useMessangerStore } from "@/stores/messanger-store";
import type { ConversationItem } from "@/types/_authenticated/messenger/chat";
import type { MessageType } from "@/types/_authenticated/messenger/message";
import { hasCachedChat } from "../_hooks/use-get-selected-chat-messages";
import { groupMessagesByDate } from "../helper/group-messages-by-date";
import { ChatActions } from "./chat-actions";
import { ChatInput } from "./chat-input";
import { MessageBubble } from "./chat-message-buble";
import { useQueryClient } from "@tanstack/react-query";

interface ChatAreaProps {
  conversationItem: ConversationItem;
  isOpenChatList: boolean;
  isLoading: boolean;
  setOpenChatList: () => void;
}

export function ChatArea({
  conversationItem,
  isOpenChatList,
  setOpenChatList,
}: ChatAreaProps) {
  const dateRef = useRef<Record<string, HTMLDivElement | null>>({});
  const bottomRef = useRef<HTMLDivElement | null>(null);
  const messageRef = useRef<Record<string, HTMLDivElement | null>>({});
  const queryClient = useQueryClient();

  const confirm = useConfirm();
  const { client, connected } = useStompSocket();

  const {
    messages: messagesData,
    setStatus,
    removeMessage,
    replyMessage,
    clearReplyMessage,
    updateMessage,
    setReplyId,
  } = useMessangerStore();

  const initials =
    conversationItem.name
      ?.split(" ")
      .map((n) => n[0])
      .join("")
      .slice(0, 2) || "??";

  // Helper function to format time
  const formatMessageTime = useCallback((dateString: string) => {
    try {
      const date = new Date(dateString);
      return date.toLocaleTimeString([], {
        hour: "2-digit",
        minute: "2-digit",
      });
    } catch {
      return dateString;
    }
  }, []);

  const onDelete = useCallback(
    (chatId: number, toUserId: number) => {
      confirm({
        title: "Delete Message",
        body: "Are you sure you want to delete this message?",
        actionButton: "Delete",
        cancelButton: "Cancel",
      }).then(async () => {
        // ❗ STOMP GUARD
        if (!client || !client.connected) {
          console.warn("STOMP is not connected");
          return;
        }

        const cachedData = await hasCachedChat(chatId);

        if (cachedData?.messages) {
          cachedData.messages.filter((item) => item.chatId !== chatId);
        }

        client.publish({
          destination: "/addOrReadMessage",
          body: JSON.stringify({
            id: chatId,
            chatStatus: ChatActionsEnum.DELETED,
          }),
        });

        client.publish({
          destination: "/chat/list",
          body: JSON.stringify({ page: 1, size: 30 }),
        });

        client.publish({
          destination: "/message/list",
          body: JSON.stringify({
            toUserId,
            page: 1,
            size: 30,
          }),
        });
        removeMessage(chatId);
        setStatus("DELETE");
        toast.error("Message deleted");
        queryClient.invalidateQueries({ queryKey: ["get-messages"] });
      });
    },
    [client],
  );

  const onSendMessage = (message: string) => {
    if (!message.trim()) return;
    if (!connected) return;

    const payload = {
      toUserId: conversationItem.id,
      message,
      chatStatus: "SENT",
      type: conversationItem.type,
      replyId: replyMessage?.chatId || null,
    };

    client?.publish({
      destination: "/addOrReadMessage",
      body: JSON.stringify(payload),
    });

    client?.publish({
      destination: "/chat/list",
      body: JSON.stringify({ page: 1, size: 30 }),
    });
    clearReplyMessage();
    onReadLastMessage(messagesData);
    queryClient.invalidateQueries({ queryKey: ["get-messages"] });
  };

  const onReadLastMessage = (list: MessageType[]) => {
    if (!connected) return;
    const lastMessage = list[list.length - 1];
    if (lastMessage?.fromUserId === conversationItem?.id) return;

    const readMessage = { ...lastMessage, status: "READ" };

    const messageContent = JSON.stringify({
      id: readMessage?.chatId,
      chatStatus: readMessage?.status,
      type: readMessage?.type,
    });

    client?.publish({ destination: `/addOrReadMessage`, body: messageContent });
    updateMessage(readMessage);
    setStatus("READ");
    queryClient.invalidateQueries({ queryKey: ["get-messages"] });
  };

  useEffect(() => {
    if (!bottomRef.current) return;

    bottomRef.current.scroll({
      top: bottomRef.current.scrollHeight + 100,
      behavior: "smooth",
    });
  }, [messagesData]);

  const groupedMessages = useMemo(() => {
    return groupMessagesByDate(messagesData ?? []);
  }, [messagesData]);

  const scrollToExactlyDate = (date: string) => {
    const el = dateRef.current[date];

    if (!el) return;

    el.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  };

  const onScrollToExactlyMessage = useCallback(
    ({ chatId }: { chatId: number }) => {
      const el = messageRef.current[chatId];

      if (!el) return;
      setReplyId(null);

      el.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
      setReplyId(chatId);
    },
    [setReplyId],
  );

  return (
    <div className="flex flex-col h-full bg-background">
      {/* Header */}
      <div className="flex items-center gap-3 p-4 bg-card border-b border-border shrink-0">
        <Button
          role="button"
          className="block md:hidden p-2"
          variant={"ghost"}
          onClick={() => setOpenChatList()}
        >
          {isOpenChatList ? (
            <PanelLeftOpen size={20} className="text-foreground" />
          ) : (
            <PanelRightOpen size={20} className="text-foreground" />
          )}
        </Button>
        <Avatar className="h-12 w-12 shrink-0 shadow-soft border border-border">
          <AvatarImage
            src={conversationItem?.imageUrl as string}
            alt={conversationItem.name}
          />
          <AvatarFallback className="font-medium bg-muted">
            {initials}
          </AvatarFallback>
        </Avatar>
        <div className="flex-1">
          <h2 className="font-semibold text-foreground">
            {conversationItem.name}
          </h2>
          {conversationItem?.status && (
            <span className="text-xs text-muted-foreground">
              {conversationItem.status}
            </span>
          )}
        </div>
        <ChatActions conversationItem={conversationItem} />
      </div>

      <div className="flex-1 overflow-y-auto" ref={bottomRef}>
        <div className="h-full py-5">
          {groupedMessages.map((message) => (
            <div
              ref={(el) => {
                if (el) dateRef.current[message.date] = el;
              }}
              key={message?.date}
              className="relative space-y-3 pb-5 flex flex-col items-center isolate"
            >
              <div className="sticky top-2 z-10 inline-flex justify-center">
                <button
                  type="button"
                  onClick={() => scrollToExactlyDate(message?.date)}
                  className="px-3 py-1 text-xs text-muted-foreground bg-muted rounded-full cursor-pointer"
                >
                  {message?.date}
                </button>
              </div>

              <div className="w-full space-y-2">
                {message?.content.map((message) => (
                  <MessageBubble
                    ref={(el) => {
                      if (el) messageRef.current[message.chatId] = el;
                    }}
                    key={message.chatId}
                    content={message.message}
                    time={formatMessageTime(message.createdDate)}
                    isRead={message.status === "READ"}
                    images={message.documentUrl ? [message.documentUrl] : []}
                    messageType={message.messageType}
                    onDelete={onDelete}
                    id={message.chatId}
                    fromUserId={message.fromUserId}
                    toUserId={message.toUserId}
                    message={message}
                    onScrollToExactlyMessage={onScrollToExactlyMessage}
                  />
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Input Area */}
      <div className="shrink-0">
        <ChatInput onSendMessage={onSendMessage} />
      </div>
    </div>
  );
}
