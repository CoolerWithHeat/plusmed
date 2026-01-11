import { Button } from "@/components";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Skeleton } from "@/components/ui/skeleton"; // Skeleton import qo'shildi
import { useConfirm } from "@/contexts/confirm-modal/confirm-provider";
import { useSocket } from "@/hooks/socket/use-general-socket"; // useSocket import
import { useAuthStore } from "@/stores/auth-store";
import { useMessangerStore } from "@/stores/messanger-store";
import type { ConversationItem } from "@/types/_authenticated/messenger/chat";
import type { MessageType } from "@/types/_authenticated/messenger/message";
import { PanelLeftOpen, PanelRightOpen } from "lucide-react";
import { useCallback, useEffect, useMemo, useRef, useState } from "react"; // useState import qo'shildi
import { toast } from "sonner";
import { hasCachedChat } from "../_hooks/use-get-selected-chat-messages";
import { groupMessagesByDate } from "../helper/group-messages-by-date";
import { ChatActions } from "./chat-actions";
import { ChatInput } from "./chat-input";
import { MessageBubble } from "./chat-message-buble";

interface ChatAreaProps {
  conversationItem: ConversationItem;
  isOpenChatList: boolean;
  isLoading?: boolean;
  isSocketConnected?: boolean;
  setOpenChatList: () => void;
}

export function ChatArea({
  conversationItem,
  isOpenChatList,
  setOpenChatList,
  isLoading: propLoading, // Prop loading
  isSocketConnected, // Socket connection status
}: ChatAreaProps) {
  const dateRef = useRef<Record<string, HTMLDivElement | null>>({});
  const bottomRef = useRef<HTMLDivElement | null>(null);
  const messageRef = useRef<Record<string, HTMLDivElement | null>>({});
  const messagesRef = useRef<MessageType[]>([]);
  const [isLoading, setIsLoading] = useState(true); // Local loading state

  const confirm = useConfirm();
  const { socket, isConnected: socketConnected } = useSocket(); // useSocket hook
  const {
    auth: { user },
  } = useAuthStore();

  const {
    messages: messagesData,
    removeMessage,
    replyMessage,
    clearReplyMessage,
    updateMessage,
    setReplyId,
    addMessage,
  } = useMessangerStore();

  const isConnected =
    isSocketConnected !== undefined ? isSocketConnected : socketConnected;
  const client = socket;

  // Initial loading holati
  useEffect(() => {
    if (propLoading !== undefined) {
      setIsLoading(propLoading);
    } else {
      const timer = setTimeout(() => {
        setIsLoading(false);
      }, 1000);
      return () => clearTimeout(timer);
    }
  }, [propLoading]);

  useEffect(() => {
    if (!isConnected) {
      console.log("Socket not connected, retrying...");
    }
  }, [isConnected]);

  const initials =
    conversationItem.name
      ?.split(" ")
      .map((n) => n[0])
      .join("")
      .slice(0, 2) || "??";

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
      if (!isConnected || !client) {
        toast.error("Not connected to server. Please try again.");
        return;
      }

      confirm({
        title: "Delete Message",
        body: "Are you sure you want to delete this message?",
        actionButton: "Delete",
        cancelButton: "Cancel",
      })
        .then(async () => {
          const cachedData = await hasCachedChat(chatId);

          if (cachedData?.messages) {
            cachedData.messages.filter((item) => item.chatId !== chatId);
          }

          const deleteMessage = JSON.stringify({
            id: chatId,
            chatStatus: "DELETED",
          });

          client.publish({
            destination: "/addOrReadMessage",
            body: deleteMessage,
          });

          client.publish({
            destination: "/chat/list",
            body: JSON.stringify({ page: 1, size: 30 }),
          });

          const messageListPayload = JSON.stringify({
            toUserId,
            page: 1,
            size: 30,
          });

          client.publish({
            destination: "/message/list",
            body: messageListPayload,
          });

          removeMessage(chatId);
          toast.success("Message deleted");
        })
        .catch(() => {});
    },
    [client, removeMessage, confirm, isConnected],
  );

  const onSendMessage = (message: string) => {
    if (!message.trim()) return;

    if (!isConnected || !client) {
      toast.error("Not connected to server. Please try again.");
      return;
    }

    const payload = {
      toUserId: conversationItem.id,
      message,
      chatStatus: "SENT",
      type: conversationItem.type,
      replyId: replyMessage?.chatId || null,
    };

    client.publish({
      destination: "/addOrReadMessage",
      body: JSON.stringify(payload),
    });

    client.publish({
      destination: "/chat/list",
      body: JSON.stringify({ page: 1, size: 30 }),
    });

    clearReplyMessage();
    onReadLastMessage(messagesData);

    addMessage({
      chatId: Date.now(),
      fromUserId: user?.id as number,
      toUserId: conversationItem.id,
      message,
      chatStatus: "SENT",
      type: conversationItem.type,
      replyId: replyMessage?.chatId || null,
      fromFullName: user?.fullName || "",
      fromProfileImage: user?.profileImageUrl || "",
      role: user?.role || "",
      toFullName: conversationItem.name,
      toProfileImage: conversationItem.profileImageUrl,
      createdDate: new Date().toISOString(),
    });
  };

  useEffect(() => {
    messagesRef.current = messagesData;
  }, [messagesData]);

  const onReadLastMessage = useCallback(
    (list: MessageType[]) => {
      if (!isConnected || !client) return;

      const lastMessage = list[list.length - 1];
      if (!lastMessage) return;
      if (lastMessage?.fromUserId === conversationItem?.id) return;

      const readMessage = { ...lastMessage, status: "READ" };

      const messageContent = JSON.stringify({
        id: readMessage?.chatId,
        chatStatus: readMessage?.status,
        type: readMessage?.type,
      });

      client.publish({
        destination: `/addOrReadMessage`,
        body: messageContent,
      });

      updateMessage(readMessage);
    },
    [client, conversationItem?.id, updateMessage, isConnected],
  );

  // Auto-scroll to bottom
  useEffect(() => {
    if (!bottomRef.current) return;

    const scrollToBottom = () => {
      bottomRef.current?.scroll({
        top: bottomRef.current.scrollHeight,
        behavior: "smooth",
      });
    };

    const timer = setTimeout(scrollToBottom, 100);
    return () => clearTimeout(timer);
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

  const renderSkeletons = () => (
    <div className="h-full py-5 space-y-6">
      {/* Header skeleton */}
      <div className="flex items-center gap-3 p-4 bg-card border-b border-border">
        <Skeleton className="h-12 w-12 rounded-full" />
        <div className="flex-1 space-y-2">
          <Skeleton className="h-4 w-1/3" />
          <Skeleton className="h-3 w-1/4" />
        </div>
      </div>

      {/* Message skeletons */}
      {Array.from({ length: 5 }).map((_, i) => (
        <div key={i} className="px-4">
          <div
            className={`flex ${i % 2 === 0 ? "justify-start" : "justify-end"} mb-4`}
          >
            <div
              className={`max-w-[70%] ${i % 2 === 0 ? "" : "flex flex-col items-end"}`}
            >
              <Skeleton className="h-8 w-32 mb-1" />
              <Skeleton
                className={`h-4 w-16 ${i % 2 === 0 ? "" : "self-end"}`}
              />
            </div>
          </div>
        </div>
      ))}
    </div>
  );

  // Socket not connected UI
  if (!isConnected) {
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
          <div className="px-3 py-1 text-xs bg-amber-100 text-amber-800 rounded-full">
            Connecting...
          </div>
        </div>

        {/* Connection warning */}
        <div className="flex-1 flex items-center justify-center">
          <div className="text-center p-8">
            <div className="inline-block p-4 bg-amber-100 rounded-full mb-4">
              <svg
                className="w-12 h-12 text-amber-600"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                />
              </svg>
            </div>
            <h3 className="text-lg font-semibold text-amber-800 mb-2">
              Connection Lost
            </h3>
            <p className="text-amber-600 mb-4">
              Trying to reconnect to chat server...
            </p>
            <div className="flex justify-center">
              <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-amber-600"></div>
            </div>
          </div>
        </div>

        {/* Disabled input */}
        <div className="shrink-0 p-4 border-t border-border">
          <div className="relative opacity-50">
            <div className="flex items-center gap-2 px-4 py-3 bg-muted rounded-full">
              <div className="flex-1 text-muted-foreground">
                Reconnecting to server...
              </div>
              <Skeleton className="h-8 w-8 rounded-full" />
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (isLoading) {
    return (
      <div className="flex flex-col h-full bg-background">
        {renderSkeletons()}
      </div>
    );
  }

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

      <div className="px-4 py-1 bg-green-50 border-b border-green-200 dark:bg-green-900 dark:border-green-800">
        <div className="flex items-center justify-center gap-2">
          <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
          <span className="text-xs text-green-700 dark:text-green-200">
            Connected
          </span>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto" ref={bottomRef}>
        <div className="h-full py-5">
          {groupedMessages.length > 0 ? (
            groupedMessages.map((message) => (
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
                    className="px-3 py-1 text-xs text-muted-foreground bg-muted rounded-full cursor-pointer hover:bg-muted/80 transition-colors"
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
            ))
          ) : (
            <div className="flex flex-col items-center justify-center h-full">
              <div className="text-center p-8">
                <div className="inline-block p-4 bg-muted rounded-full mb-4">
                  <svg
                    className="w-12 h-12 text-muted-foreground"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"
                    />
                  </svg>
                </div>
                <h3 className="text-lg font-semibold text-foreground mb-2">
                  No messages yet
                </h3>
                <p className="text-muted-foreground">
                  Start the conversation by sending a message
                </p>
              </div>
            </div>
          )}
        </div>
      </div>

      <div className="shrink-0">
        <ChatInput onSendMessage={onSendMessage} disabled={!isConnected} />
      </div>
    </div>
  );
}

export function ChatAreaSkeleton() {
  return (
    <div className="flex flex-col h-full bg-background">
      {/* Header skeleton */}
      <div className="flex items-center gap-3 p-4 bg-card border-b border-border shrink-0">
        <Skeleton className="h-12 w-12 rounded-full" />
        <div className="flex-1 space-y-2">
          <Skeleton className="h-4 w-1/3" />
          <Skeleton className="h-3 w-1/4" />
        </div>
        <Skeleton className="h-8 w-8 rounded-full" />
      </div>

      {/* Messages skeletons */}
      <div className="flex-1 overflow-y-auto p-4 space-y-6">
        {Array.from({ length: 8 }).map((_, i) => (
          <div
            key={i}
            className={`flex ${i % 2 === 0 ? "justify-start" : "justify-end"}`}
          >
            <div
              className={`max-w-[70%] ${i % 2 === 0 ? "" : "flex flex-col items-end"}`}
            >
              <Skeleton className="h-20 w-48 mb-1 rounded-2xl" />
              <Skeleton
                className={`h-3 w-12 ${i % 2 === 0 ? "" : "self-end"}`}
              />
            </div>
          </div>
        ))}
      </div>

      {/* Input skeleton */}
      <div className="shrink-0 p-4 border-t border-border">
        <div className="flex gap-2">
          <Skeleton className="flex-1 h-10 rounded-full" />
          <Skeleton className="h-10 w-10 rounded-full" />
        </div>
      </div>
    </div>
  );
}
