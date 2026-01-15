import { Card, Skeleton, Tabs, TabsList, TabsTrigger } from "@/components";
import PageWrapper from "@/components/common/page-wrapper";
import { useSocket } from "@/hooks/socket/use-general-socket";
import { useQueryParamUtils } from "@/hooks/use-query-param-utils";
import { cn } from "@/lib/utils";
import { MessagesService } from "@/services/_authenticated/messages";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import { useSearchParams } from "react-router-dom";

import type { ConversationItem } from "@/types/_authenticated/messenger/chat";
import { getCachedMessages } from "../../../db/db-instance";
import { AuthService } from "../../../services/auth/log-in";
import { useAuthStore } from "../../../stores/auth-store";
import { useMessangerStore } from "../../../stores/messanger-store";
import type { MessageType } from "../../../types/_authenticated/messenger/message";
import ChatArea from "./_components/chat-area";
import { ConversationList } from "./_components/conversation-list";
import { setChatMessages } from "./_hooks/use-get-selected-chat-messages";

const { useGetChatList } = new MessagesService();

function ConversationSkeleton() {
  return (
    <Card className="flex flex-row items-center gap-3 p-3">
      <Skeleton className="w-12 h-12 rounded-full" />
      <div className="flex-1 w-full space-y-2">
        <Skeleton className="h-4 w-3/4" />
        <Skeleton className="h-3 w-1/2" />
      </div>
    </Card>
  );
}

const { getLoggedInUser } = new AuthService();

export default function MessagesPage() {
  const { t } = useTranslation();
  const { addQueryParams } = useQueryParamUtils();
  const loggedUser = getLoggedInUser();
  const [messageLoading, setMessageLoading] = useState(false);

  const messageSubscriptionRef = useRef<any>(null);
  const lastRequestedChatIdRef = useRef<string | null>(null);

  const {
    auth: { user },
  } = useAuthStore();
  const [searchParams] = useSearchParams();
  const doctorIdFromUrl = searchParams.get("doctorId");

  const { socket, isConnected } = useSocket();

  const containerRef = useRef<HTMLDivElement | null>(null);
  const loadMoreRef = useRef<HTMLDivElement | null>(null);

  const [activeConversationId, setActiveConversationId] = useState<
    string | null
  >(doctorIdFromUrl);
  const [isOpenChatList, setOpenChatList] = useState(false);

  useEffect(() => {
    if (activeConversationId) {
      lastRequestedChatIdRef.current = activeConversationId;
    }
  }, [activeConversationId]);

  const { data, fetchNextPage, hasNextPage, isFetchingNextPage, isLoading } =
    useGetChatList({ size: 15 });

  const conversations = useMemo(() => {
    if (!data?.pages) return [];
    return data.pages.flatMap((page) => page.data.object);
  }, [data]);

  const selectedChat = useMemo<ConversationItem | null>(() => {
    if (!activeConversationId) return null;
    return (
      conversations.find((c) => String(c.id) === activeConversationId) || null
    );
  }, [activeConversationId, conversations]);

  const { setMessages } = useMessangerStore();

  useEffect(() => {
    if (!doctorIdFromUrl) return;

    const exists = conversations.find((c) => String(c.id) === doctorIdFromUrl);

    if (exists) {
      setActiveConversationId(doctorIdFromUrl);
    }
  }, [doctorIdFromUrl, conversations]);

  const onSelectConversation = useCallback(
    async (conversation: ConversationItem) => {
      const id = String(conversation.id);

      // Prevent duplicate requests for the same chat if it's already active
      if (
        activeConversationId === id &&
        lastRequestedChatIdRef.current === id
      ) {
        return;
      }

      setActiveConversationId(id);
      addQueryParams({ doctorId: id });
      lastRequestedChatIdRef.current = id;

      // Set loading state when selecting conversation
      setMessageLoading(true);

      const { messages } = await getCachedMessages(conversation);
      setMessages(messages as Array<MessageType>);

      // Only send requests if socket is connected
      if (socket && isConnected) {
        const data = JSON.stringify({ page: 1, size: 30 });
        socket.publish({
          destination: "/chat/list",
          body: data,
        });

        const messageContent = JSON.stringify({
          toUserId: conversation.id,
          page: 1,
          size: 100,
          type: conversation.type,
        });
        socket.publish({
          destination: "/message/list",
          body: messageContent,
        });
      } else {
        // If socket not connected, stop loading after showing cached messages
        setMessageLoading(false);
      }
    },
    [addQueryParams, socket, isConnected, setMessages, activeConversationId]
  );

  useEffect(() => {
    if (!activeConversationId && conversations.length > 0 && !doctorIdFromUrl) {
      const sortedConversations = [...conversations].sort((a, b) => {
        const aTime = new Date(a.lastConversationTime).getTime();
        const bTime = new Date(b.lastConversationTime).getTime();
        return bTime - aTime;
      });

      const mostRecent = sortedConversations[0];
      if (mostRecent) {
        onSelectConversation(mostRecent);
      }
    }
  }, [
    conversations,
    activeConversationId,
    doctorIdFromUrl,
    onSelectConversation,
  ]);

  useEffect(() => {
    if (!loadMoreRef.current || !containerRef.current || !hasNextPage) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && hasNextPage && !isFetchingNextPage) {
          fetchNextPage();
        }
      },
      {
        root: containerRef.current,
        rootMargin: "120px",
      }
    );

    observer.observe(loadMoreRef.current);

    return () => observer.disconnect();
  }, [fetchNextPage, hasNextPage, isFetchingNextPage]);

  useEffect(() => {
    // Clean up previous subscription first
    if (messageSubscriptionRef.current) {
      messageSubscriptionRef.current.unsubscribe();
      messageSubscriptionRef.current = null;
    }

    // Only subscribe if we have all required conditions
    if (selectedChat && socket && isConnected) {
      const userId = user?.id || loggedUser?.id;

      // Add a small delay to prevent race conditions with multiple rapid selections
      const timeoutId = setTimeout(() => {
        // Double-check the chat is still selected
        if (String(selectedChat.id) !== lastRequestedChatIdRef.current) {
          return;
        }

        // Request fresh messages when subscribing
        const messageContent = JSON.stringify({
          toUserId: selectedChat.id,
          page: 1,
          size: 100,
          type: selectedChat.type,
        });
        socket.publish({
          destination: "/message/list",
          body: messageContent,
        });

        messageSubscriptionRef.current = socket.subscribe(
          `/topic/message/list/${userId}/${selectedChat?.id}`,
          (messages) => {
            const chatMessages = JSON.parse(messages.body);
            const chat = { ...selectedChat, ...chatMessages };

            setMessageLoading(false);

            if (selectedChat?.count > 0) {
              const lastMessage =
                chatMessages.object[chatMessages.object.length - 1];

              const data = JSON.stringify({ page: 1, size: 30 });
              socket.publish({
                destination: "/chat/list",
                body: data,
              });

              const messageContent = JSON.stringify({
                id: lastMessage?.chatId,
                chatStatus: "READ",
                type: selectedChat?.type,
              });
              socket.publish({
                destination: "/addOrReadMessage",
                body: messageContent,
              });
            }

            setChatMessages(chat).then((messages) => {
              setMessages(messages);
            });
          }
        );
      }, 100); // 100ms delay to debounce rapid selections

      return () => {
        clearTimeout(timeoutId);
        if (messageSubscriptionRef.current) {
          messageSubscriptionRef.current.unsubscribe();
          messageSubscriptionRef.current = null;
        }
      };
    } else if (!isConnected && selectedChat) {
      // If socket is not connected but we have a selected chat, stop loading
      setMessageLoading(false);
    }
  }, [
    selectedChat,
    socket,
    isConnected,
    user?.id,
    loggedUser?.id,
    setMessages,
  ]);

  return (
    <PageWrapper className="flex h-[calc(100vh-6rem)] rounded-lg bg-background">
      <div
        ref={containerRef}
        className={cn(
          "w-full md:max-w-96 h-full overflow-y-auto transition-all border-r rounded-sm border-border",
          isOpenChatList ? "max-w-full" : "max-w-0"
        )}
      >
        {isLoading && conversations.length === 0 && (
          <div className="space-y-2 p-4">
            <Tabs value="all">
              <TabsList className="w-full">
                <TabsTrigger value="all" className="flex-1">
                  {t("dashboard.messages.all")}
                </TabsTrigger>
              </TabsList>
            </Tabs>

            {Array.from({ length: 10 }).map((_, i) => (
              <ConversationSkeleton key={i} />
            ))}
          </div>
        )}

        {conversations.length > 0 && (
          <div>
            <ConversationList
              conversations={conversations}
              activeId={activeConversationId}
              onSelect={onSelectConversation}
              isOpenChatList={isOpenChatList}
              setOpenChatList={() => setOpenChatList((p) => !p)}
            />

            <div ref={loadMoreRef} />

            {isFetchingNextPage && (
              <div className="p-2 space-y-2">
                <ConversationSkeleton />
                <ConversationSkeleton />
              </div>
            )}
          </div>
        )}

        {/* EMPTY STATE */}
        {!isLoading && conversations.length === 0 && (
          <div className="flex h-full items-center justify-center text-muted-foreground">
            No conversations yet
          </div>
        )}
      </div>

      <div className="flex-1 min-w-0 h-full">
        {selectedChat ? (
          <ChatArea
            conversationItem={selectedChat}
            isOpenChatList={isOpenChatList}
            setOpenChatList={() => setOpenChatList((p) => !p)}
            isLoading={messageLoading}
            isSocketConnected={isConnected}
          />
        ) : (
          <div className="flex h-full items-center justify-center text-muted-foreground">
            Select a conversation
          </div>
        )}
      </div>
    </PageWrapper>
  );
}
