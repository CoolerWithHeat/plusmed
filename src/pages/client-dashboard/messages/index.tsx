<<<<<<< HEAD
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
=======
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import { useSearchParams } from "react-router-dom";
import { Card, Skeleton, Tabs, TabsList, TabsTrigger } from "@/components";
import PageWrapper from "@/components/common/page-wrapper";
import { useSocket } from "@/hooks/socket/use-general-socket";
import { useQueryParamUtils } from "@/hooks/use-query-param-utils";
import { cn } from "@/lib/utils";
import { MessagesService } from "@/services/_authenticated/messages";
>>>>>>> fc1787568762c348d6eed9087f7c75ea9540188c

import type { ConversationItem } from "@/types/_authenticated/messenger/chat";
import { getCachedMessages } from "../../../db/db-instance";
import { AuthService } from "../../../services/auth/log-in";
import { useAuthStore } from "../../../stores/auth-store";
import { useMessangerStore } from "../../../stores/messanger-store";
import type { MessageType } from "../../../types/_authenticated/messenger/message";
import { ChatArea } from "./_components/chat-area";
import { ConversationList } from "./_components/conversation-list";
import { setChatMessages } from "./_hooks/use-get-selected-chat-messages";

<<<<<<< HEAD
const { useGetChatList, useGetMessages } = new MessagesService();
const { useFetchDoctorInfo } = new DoctorsAPI();
=======
const { useGetChatList } = new MessagesService();
>>>>>>> fc1787568762c348d6eed9087f7c75ea9540188c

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
<<<<<<< HEAD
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
=======
	const { t } = useTranslation();
	const { addQueryParams } = useQueryParamUtils();
	const loggedUser = getLoggedInUser();
	const [messageLoading, setMessageLoading] = useState(false);

	const messageSubscriptionRef = useRef<any>(null);
>>>>>>> fc1787568762c348d6eed9087f7c75ea9540188c

	const {
		auth: { user },
	} = useAuthStore();
	const [searchParams] = useSearchParams();
	const doctorIdFromUrl = searchParams.get("doctorId");

	// 关键修复: 正确解构 useSocket 的返回值
	const { socket, isConnected } = useSocket();

	const containerRef = useRef<HTMLDivElement | null>(null);
	const loadMoreRef = useRef<HTMLDivElement | null>(null);

<<<<<<< HEAD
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
=======
	const [activeConversationId, setActiveConversationId] = useState<
		string | null
	>(doctorIdFromUrl);
	const [isOpenChatList, setOpenChatList] = useState(false);
>>>>>>> fc1787568762c348d6eed9087f7c75ea9540188c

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
			setActiveConversationId(id);
			addQueryParams({ doctorId: id });

			const { messages } = await getCachedMessages(conversation);

			const data = JSON.stringify({ page: 1, size: 30 });
			// @ts-expect-error
			socket?.send(`/chat/list`, {}, data);
			setMessages(messages as Array<MessageType>);
			const messageContent = JSON.stringify({
				toUserId: conversation.id,
				page: 1,
				size: 100,
				type: conversation.type,
			});
			// @ts-expect-error
			socket?.send(`/message/list`, {}, messageContent);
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

	// 关键修复: 添加 socket 连接检查
	useEffect(() => {
		if (selectedChat && socket && isConnected) {
			const userId = user?.id || loggedUser?.id;

			// 先取消之前的订阅
			if (messageSubscriptionRef.current) {
				messageSubscriptionRef.current.unsubscribe();
			}

			messageSubscriptionRef.current = socket.subscribe(
				`/topic/message/list/${userId}/${selectedChat?.id}`,
				(messages) => {
					const chatMessages = JSON.parse(messages.body);
					const chat = { ...selectedChat, ...chatMessages };

					setMessageLoading(false);

					if (selectedChat?.count > 0) {
						const lastMessage = chatMessages.object[chatMessages.object.length - 1];

						const data = JSON.stringify({ page: 1, size: 30 });
						// @ts-expect-error
						socket.send(`/chat/list`, {}, data);

						const messageContent = JSON.stringify({
							id: lastMessage?.chatId,
							chatStatus: "READ",
							type: selectedChat?.type,
						});
						// @ts-expect-error
						socket.send(`/addOrReadMessage`, {}, messageContent);
					}

					setChatMessages(chat).then((messages) => {
						setMessages(messages);
					});
				},
			);
		}

<<<<<<< HEAD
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
=======
		// 清理函数
		return () => {
			if (messageSubscriptionRef.current) {
				messageSubscriptionRef.current.unsubscribe();
				messageSubscriptionRef.current = null;
			}
		};
	}, [selectedChat, socket]);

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
>>>>>>> fc1787568762c348d6eed9087f7c75ea9540188c
}
