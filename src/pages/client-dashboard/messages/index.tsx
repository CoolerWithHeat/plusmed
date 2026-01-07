import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { useTranslation } from "react-i18next";

import PageWrapper from "@/components/common/page-wrapper";
import { Card, Skeleton, Tabs, TabsList, TabsTrigger } from "@/components";
import { cn } from "@/lib/utils";

import { MessagesService } from "@/services/_authenticated/messages";
import { useStompSocket } from "@/hooks/socket/use-general-socket";
import { useAuthStore } from "@/stores/auth-store";
import { useQueryParamUtils } from "@/hooks/use-query-param-utils";

import type { ConversationItem } from "@/types/_authenticated/messenger/chat";
import { ConversationList } from "./_components/conversation-list";
import { ChatArea } from "./_components/chat-area";
import { useMessangerStore } from "@/stores/messanger-store";

const { useGetChatList } = new MessagesService();

/* -------------------- Skeleton -------------------- */

function ConversationSkeleton() {
	return (
		<Card className="flex items-center gap-3 p-3">
			<Skeleton className="h-12 w-12 rounded-full" />
			<div className="flex-1 space-y-2">
				<Skeleton className="h-4 w-3/4" />
				<Skeleton className="h-3 w-1/2" />
			</div>
		</Card>
	);
}

/* -------------------- PAGE -------------------- */

export default function MessagesPage() {
	const { t } = useTranslation();
	const { addQueryParams } = useQueryParamUtils();
	const { client } = useStompSocket();
	const { auth: { user } } = useAuthStore();
	const { setMessages, status, setStatus } = useMessangerStore();

	const [searchParams] = useSearchParams();
	const doctorIdFromUrl = searchParams.get("doctorId");

	const containerRef = useRef<HTMLDivElement>(null);
	const subscriptionRef = useRef<any>(null);

	const [activeConversationId, setActiveConversationId] = useState<string | null>(
		doctorIdFromUrl,
	);
	const [isOpenChatList, setOpenChatList] = useState(false);

	/* -------------------- Chat list -------------------- */

	const {
		data,
		fetchNextPage,
		hasNextPage,
		isFetchingNextPage,
		isLoading,
	} = useGetChatList({ size: 15 });

	const conversations = useMemo(() => {
		if (!data?.pages) return [];
		return data.pages.flatMap((p) => p.data.object);
	}, [data]);

	/* -------------------- Selected chat (SINGLE SOURCE) -------------------- */

	const selectedChat = useMemo(() => {
		if (!activeConversationId) return null;
		return conversations.find(
			(c) => String(c.id) === activeConversationId,
		) || null;
	}, [activeConversationId, conversations]);

	/* -------------------- Select conversation -------------------- */

	const onSelectConversation = (conversation: ConversationItem) => {
		if (!conversation.id) return;

		const id = String(conversation.id);
		setActiveConversationId(id);
		addQueryParams({ doctorId: id });

		// clear old messages immediately
		setMessages([]);
	};

	/* -------------------- URL → STATE -------------------- */

	useEffect(() => {
		if (!doctorIdFromUrl) return;

		const exists = conversations.find(
			(c) => String(c.id) === doctorIdFromUrl,
		);

		if (exists) {
			setActiveConversationId(doctorIdFromUrl);
		}
	}, [doctorIdFromUrl, conversations]);

	/* -------------------- SOCKET SUBSCRIPTION -------------------- */

	useEffect(() => {
		if (!client?.connected || !user?.id || !selectedChat) return;

		// unsubscribe old
		subscriptionRef.current?.unsubscribe();

		// subscribe new
		const subscription = client.subscribe(
			`/topic/message/list/${user.id}/${selectedChat.id}`,
			(msg) => {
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
				size: 200,
				type: selectedChat.type,
			}),
		});

		return () => {
			subscription.unsubscribe();
			setStatus("GET");
		}
	}, [client, user?.id, selectedChat, status]);

	/* -------------------- LOAD MORE (SCROLL) -------------------- */

	const onScroll = useCallback(() => {
		console.log("scrolling...");
		if (!containerRef.current || !hasNextPage || isFetchingNextPage) return;

		const { scrollTop, scrollHeight, clientHeight } = containerRef.current;

		if (scrollTop + clientHeight >= scrollHeight * 0.8) {
			fetchNextPage();
		}
	}, [fetchNextPage, hasNextPage, isFetchingNextPage]);

	useEffect(() => {
		const el = containerRef.current;
		if (!el) return;

		el.addEventListener("scroll", onScroll);
		return () => el.removeEventListener("scroll", onScroll);
	}, [onScroll]);

	/* -------------------- RENDER -------------------- */

	return (
		<PageWrapper className="flex h-[calc(100vh-6rem)] overflow-hidden rounded-lg bg-background">
			{/* CHAT LIST */}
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

						{Array.from({ length: 6 }).map((_, i) => (
							<ConversationSkeleton key={i} />
						))}
					</div>
				)}

				{conversations.length > 0 && (
					<ConversationList
						conversations={conversations}
						activeId={activeConversationId}
						onSelect={onSelectConversation}
						isOpenChatList={isOpenChatList}
						setOpenChatList={() => setOpenChatList((p) => !p)}
					/>
				)}
			</div>

			{/* CHAT AREA */}
			<div className="flex-1 min-w-0" ref={containerRef}>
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
