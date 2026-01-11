import { Card, Skeleton, Tabs, TabsList, TabsTrigger } from "@/components";
import PageWrapper from "@/components/common/page-wrapper";
import { useQueryParamUtils } from "@/hooks/use-query-param-utils";
import { cn } from "@/lib/utils";
import { MessagesService } from "@/services/_authenticated/messages";
import { DoctorsAPI } from "@/services/doctors";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import { useSearchParams } from "react-router-dom";
import { useQueryClient } from "@tanstack/react-query";
import { useStompSocket, type SocketSubscription } from "@/hooks/socket/use-general-socket";
import { formatDateDDMMYYYY } from "@/utils/date-format";

import type { ConversationItem } from "@/types/_authenticated/messenger/chat";
import type { ChatVisibility } from "../../../enums/chat-enum";
import { AuthService } from "../../../services/auth/log-in";
import { useAuthStore } from "../../../stores/auth-store";
import { useMessangerStore } from "../../../stores/messanger-store";
import { ChatArea } from "./_components/chat-area";
import { ConversationList } from "./_components/conversation-list";

const { useGetChatList, useGetMessages } = new MessagesService();
const { useFetchDoctorInfo } = new DoctorsAPI();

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
  const queryClient = useQueryClient();
  const {
    auth: { user },
  } = useAuthStore();
  const [searchParams] = useSearchParams();
  const doctorIdFromUrl = searchParams.get("doctorId");
  const { connected, subscribe } = useStompSocket();
  
  const containerRef = useRef<HTMLDivElement | null>(null);
  const loadMoreRef = useRef<HTMLDivElement | null>(null);
  const chatListSubscriptionRef = useRef<SocketSubscription | null>(
    null
  );

  const [activeConversationId, setActiveConversationId] = useState<
    string | null
  >(doctorIdFromUrl);
  const [isOpenChatList, setOpenChatList] = useState(false);

  const { data, fetchNextPage, hasNextPage, isFetchingNextPage, isLoading } =
    useGetChatList({ size: 15 });

  const conversations = useMemo(() => {
    if (!data?.pages) return [];
    return data.pages.flatMap((page) => page.data.object);
  }, [data]);

  // Fetch doctor info when doctorId is in URL but not in conversations
  const shouldFetchDoctor = useMemo(() => {
    if (!doctorIdFromUrl) return false;
    const exists = conversations.find((c) => String(c.id) === doctorIdFromUrl);
    return !exists;
  }, [doctorIdFromUrl, conversations]);

  const { data: doctorData } = useFetchDoctorInfo({
    id: shouldFetchDoctor && doctorIdFromUrl ? doctorIdFromUrl : "",
    date: formatDateDDMMYYYY(new Date()),
  });

  const selectedChat = useMemo<ConversationItem | null>(() => {
    if (!activeConversationId) return null;

    // First, try to find in existing conversations
    const existingConversation = conversations.find(
      (c) => String(c.id) === activeConversationId
    );

    if (existingConversation) return existingConversation;

    // If not found but we have doctor data from URL, create a temporary conversation
    if (doctorIdFromUrl && doctorData?.data) {
      const doctor = doctorData.data;
      return {
        id: doctor.id,
        name: doctor.fullName || "",
        imageUrl: doctor.profileImageUrl || null,
        count: 0,
        lastSeen: null,
        lastConversationTime: new Date().toISOString(),
        isOnline: doctor.isOnline || null,
        fee: doctor.fee || null,
        speciality: doctor.speciality?.[0] || null,
        status: null,
        lastText: "",
        type: "PRIVATE",
        roleName: "DOCTOR",
        isEnoughMoney: true,
        isChatActive: true,
        age: doctor.age || 0,
        messages: [],
      } as ConversationItem;
    }

    return null;
  }, [activeConversationId, conversations, doctorIdFromUrl, doctorData]);

  const { setMessages } = useMessangerStore();

  const { data: messages, isLoading: isLoadingMessages } = useGetMessages({
    type: selectedChat?.type as ChatVisibility,
    toUserId: selectedChat?.id || loggedUser?.id || (user?.id as number),
    size: 15,
  });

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
    [addQueryParams]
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
      }
    );

    observer.observe(loadMoreRef.current);

    return () => observer.disconnect();
  }, [fetchNextPage, hasNextPage, isFetchingNextPage]);

  useEffect(() => {
    if (!messages?.data) return;
    setMessages(messages.data?.object);
  }, [messages, setMessages]);

  useEffect(() => {
    if (!connected || !user?.id) return;

    if (chatListSubscriptionRef.current) {
      chatListSubscriptionRef.current.unsubscribe();
      chatListSubscriptionRef.current = null;
    }

    try {
      const subscription = subscribe(
        `/topic/chat/list/${user.id}`,
        (message) => {
          try {
            const response = JSON.parse(message.body);

            if (response?.object || response?.data) {
              queryClient.invalidateQueries({ queryKey: ["get-chat-list"] });
            }
          } catch (error) {
            console.error("Error parsing chat list update:", error);
          }
        }
      );

      chatListSubscriptionRef.current = subscription || null;
    } catch (error) {
      console.error("Error subscribing to chat list:", error);
    }

    return () => {
      if (chatListSubscriptionRef.current) {
        chatListSubscriptionRef.current.unsubscribe();
        chatListSubscriptionRef.current = null;
      }
    };
  }, [connected, user?.id, subscribe, queryClient]);

  return (
    <PageWrapper className="flex h-[calc(100vh-6rem)] overflow-hidden rounded-lg bg-background">
      <div
        ref={containerRef}
        className={cn(
          "w-full md:max-w-96 h-full overflow-y-auto transition-all",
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
            {t("dashboard.messages.noConversations")}
          </div>
        )}
      </div>

      <div className="flex-1 min-w-0 h-full">
        {selectedChat ? (
          <ChatArea
            conversationItem={selectedChat}
            isOpenChatList={isOpenChatList}
            setOpenChatList={() => setOpenChatList((p) => !p)}
            isLoading={isLoadingMessages}
          />
        ) : (
          <div className="flex h-full items-center justify-center text-muted-foreground">
            {t("dashboard.messages.selectConversation")}
          </div>
        )}
      </div>
    </PageWrapper>
  );
}
