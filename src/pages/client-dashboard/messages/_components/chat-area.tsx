import { Button } from "@/components";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { useConfirm } from "@/contexts/confirm-modal/confirm-provider";
import {
  useStompSocket,
  type SocketSubscription,
} from "@/hooks/socket/use-general-socket";
import { useAuthStore } from "@/stores/auth-store";
import { useMessangerStore } from "@/stores/messanger-store";
import type { ConversationItem } from "@/types/_authenticated/messenger/chat";
import type { MessageType } from "@/types/_authenticated/messenger/message";
import { PanelLeftOpen, PanelRightOpen } from "lucide-react";
import { useCallback, useEffect, useMemo, useRef } from "react";
import { toast } from "sonner";
import { hasCachedChat } from "../_hooks/use-get-selected-chat-messages";
import { groupMessagesByDate } from "../helper/group-messages-by-date";
import { ChatActions } from "./chat-actions";
import { ChatInput } from "./chat-input";
import { MessageBubble } from "./chat-message-buble";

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
  const subscriptionRef = useRef<SocketSubscription | null>(null);
  const hasMarkedAsReadRef = useRef<Set<number>>(new Set());
  const messagesRef = useRef<MessageType[]>([]);

  const confirm = useConfirm();
  const { client, connected, subscribe } = useStompSocket();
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
    setMessages,
    addMessage,
  } = useMessangerStore();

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
      confirm({
        title: "Delete Message",
        body: "Are you sure you want to delete this message?",
        actionButton: "Delete",
        cancelButton: "Cancel",
      }).then(async () => {
        if (!client || !client.connected) {
          console.warn("STOMP is not connected");
          return;
        }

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
      });
    },
    [client, removeMessage, confirm],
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

  // Keep messagesRef in sync with messagesData
  useEffect(() => {
    messagesRef.current = messagesData;
  }, [messagesData]);

  const onReadLastMessage = useCallback(
    (list: MessageType[]) => {
      if (!client?.connected) return;
      const lastMessage = list[list.length - 1];
      if (!lastMessage) return;
      if (lastMessage?.fromUserId === conversationItem?.id) return;

      const readMessage = { ...lastMessage, status: "READ" };

      const messageContent = JSON.stringify({
        id: readMessage?.chatId,
        chatStatus: readMessage?.status,
        type: readMessage?.type,
      });

      client?.publish({
        destination: `/addOrReadMessage`,
        body: messageContent,
      });
      updateMessage(readMessage);
    },
    [client, conversationItem?.id, updateMessage],
  );

  useEffect(() => {
    if (!connected || !conversationItem?.id || !client) return;
    if (!messagesData || messagesData.length === 0) return;

    if (
      conversationItem.count > 0 &&
      !hasMarkedAsReadRef.current.has(conversationItem.id)
    ) {
      const lastUnreadMessage = messagesData
        .slice()
        .reverse()
        .find((msg) => msg.fromUserId === conversationItem.id);

      if (lastUnreadMessage) {
        hasMarkedAsReadRef.current.add(conversationItem.id);

        const messageContent = JSON.stringify({
          id: lastUnreadMessage.chatId,
          chatStatus: "READ",
          type: conversationItem.type,
        });

        client.publish({
          destination: "/addOrReadMessage",
          body: messageContent,
        });

        client.publish({
          destination: "/chat/list",
          body: JSON.stringify({ page: 1, size: 30 }),
        });
      }
    }

    if (
      conversationItem.count === 0 &&
      hasMarkedAsReadRef.current.has(conversationItem.id)
    ) {
      hasMarkedAsReadRef.current.delete(conversationItem.id);
    }
  }, [
    connected,
    conversationItem?.id,
    conversationItem?.count,
    messagesData,
    client,
    conversationItem?.type,
  ]);

  useEffect(() => {
    if (!connected || !conversationItem?.id || !user?.id) return;

    // Cleanup previous subscription
    if (subscriptionRef.current) {
      subscriptionRef.current.unsubscribe();
      subscriptionRef.current = null;
    }

    try {
      const subscription = subscribe(
        `/topic/message/list/${user.id}/${conversationItem.id}`,
        (message) => {
          try {
            const response = JSON.parse(message.body);

            if (response?.object && Array.isArray(response.object)) {
              const newMessages = response.object as MessageType[];
              // Use ref to get current messages without adding to dependencies
              const currentMessageIds = new Set(
                messagesRef.current.map((msg) => msg.chatId),
              );
              const newMessageIds = new Set(
                newMessages.map((msg) => msg.chatId),
              );

              const deletedIds = Array.from(currentMessageIds).filter(
                (id) => !newMessageIds.has(id),
              );

              if (deletedIds.length > 0) {
                for (const id of deletedIds) {
                  removeMessage(id);
                }
              } else {
                setMessages(newMessages);
              }

              const lastMessage = newMessages[newMessages.length - 1];
              if (
                lastMessage &&
                lastMessage.fromUserId === conversationItem.id
              ) {
                setTimeout(() => onReadLastMessage(newMessages), 100);
              }
            }
          } catch (error) {
            console.error("Error parsing message:", error);
          }
        },
      );

      subscriptionRef.current = subscription;
    } catch (error) {
      console.error("Error subscribing to messages:", error);
    }

    return () => {
      if (subscriptionRef.current) {
        subscriptionRef.current.unsubscribe();
        subscriptionRef.current = null;
      }
    };
  }, [
    connected,
    conversationItem?.id,
    user?.id,
    subscribe,
    setMessages,
    removeMessage,
    onReadLastMessage,
  ]);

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
