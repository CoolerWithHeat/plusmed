import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import { useSearchParams } from "react-router-dom";
import { Card, Skeleton, Tabs, TabsList, TabsTrigger } from "@/components";
import PageWrapper from "@/components/common/page-wrapper";
import { useQueryParamUtils } from "@/hooks/use-query-param-utils";
import { cn } from "@/lib/utils";
import { MessagesService } from "@/services/_authenticated/messages";

import type { ConversationItem } from "@/types/_authenticated/messenger/chat";
import { ChatArea } from "./_components/chat-area";
import { ConversationList } from "./_components/conversation-list";
import { useStompSocket } from "../../../hooks/socket/use-general-socket";
import { useAuthStore } from "../../../stores/auth-store";
import { useMessangerStore } from "../../../stores/messanger-store";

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

export default function MessagesPage() {
  const { t } = useTranslation();
  const { addQueryParams } = useQueryParamUtils();

  const [searchParams] = useSearchParams();
  const { client } = useStompSocket();
  const doctorIdFromUrl = searchParams.get("doctorId");

  const containerRef = useRef<HTMLDivElement | null>(null);
  const loadMoreRef = useRef<HTMLDivElement | null>(null);
  const subscriptionRef = useRef<any>(null);

  const [activeConversationId, setActiveConversationId] = useState<
    string | null
  >(doctorIdFromUrl);
  const [isOpenChatList, setOpenChatList] = useState(false);

  const { data, fetchNextPage, hasNextPage, isFetchingNextPage, isLoading } =
    useGetChatList({ size: 15 });

  const {
    auth: { user },
  } = useAuthStore();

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

  const { setMessages, setStatus } = useMessangerStore();

  useEffect(() => {
    if (!doctorIdFromUrl) return;

    const exists = conversations.find((c) => String(c.id) === doctorIdFromUrl);

    if (exists) {
      setActiveConversationId(doctorIdFromUrl);
    }
  }, [doctorIdFromUrl, conversations]);

  const onSelectConversation = useCallback(
    (conversation: ConversationItem) => {
      const id = String(conversation.id);
      setActiveConversationId(id);
      addQueryParams({ doctorId: id });
    },
    [addQueryParams],
  );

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
      },
    );

    observer.observe(loadMoreRef.current);

    return () => observer.disconnect();
  }, [fetchNextPage, hasNextPage, isFetchingNextPage]);

  console.log(selectedChat);

  useEffect(() => {
    if (!client?.connected || !user?.id || !selectedChat) return;

    subscriptionRef.current?.unsubscribe();

    const subscription = client.subscribe(
      `/topic/message/list/${user.id}/${selectedChat.id}`,
      (msg) => {
        console.log("msg");

        const payload = JSON.parse(msg.body);
        setMessages(payload.object || []);
      },
    );

    subscriptionRef.current = subscription;

    // initial fetch
    client.publish({
      destination: "/message/list",
      body: JSON.stringify({
        toUserId: selectedChat.id,
        page: 1,
        size: 100,
        type: selectedChat.type,
      }),
    });

    return () => {
      subscription.unsubscribe();
      setStatus("GET");
    };
  }, [client, user?.id, selectedChat]);

  return (
    <PageWrapper className="flex h-[calc(100vh-6rem)] overflow-hidden rounded-lg bg-background">
      <div
        ref={containerRef}
        className={cn(
          "w-full md:max-w-96 h-full overflow-y-auto transition-all",
          isOpenChatList ? "max-w-full" : "max-w-0",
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
