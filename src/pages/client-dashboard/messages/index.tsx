import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { ChatVisibility } from "@/enums/chat-enum";
import { MessagesService } from "@/services/_authenticated/messages";
import { useQueryParamUtils } from "../../../hooks/use-query-param-utils";
import type { ConversationItem } from "../../../types/_authenticated/messenger/chat";
import type { MessageType } from "../../../types/_authenticated/messenger/message";
import { ChatArea } from "./_components/chat-area";
import { ConversationList } from "./_components/conversation-list";
import { Card, Skeleton, Tabs, TabsList, TabsTrigger } from "@/components";
import { useTranslation } from "react-i18next";
import PageWrapper from "@/components/common/page-wrapper";
import { cn } from "@/lib/utils";

const { useGetMessages, useGetChatList } = new MessagesService();

export function ConversationSkeleton() {
	return (
		<Card className="flex flex-row items-center gap-x-3 p-3">
			<Skeleton className="w-12 h-12 rounded-full" />
			<div className="flex-1 space-y-2">
				<Skeleton className="h-4 w-3/4" />
				<Skeleton className="h-3 w-1/2" />
			</div>
		</Card>
	);
}

export default function MessagesPage() {
	const { t } = useTranslation()
	const containerRef = useRef<HTMLDivElement | null>(null);
	const loadMoreRef = useRef<HTMLDivElement | null>(null);
	const [searchParams] = useSearchParams();
	const doctorId = searchParams.get("doctorId");

	const { mutateAsync, data: messagesData } = useGetMessages();

	const [activeConversationId, setActiveConversationId] = useState<
		string | null
	>(doctorId ?? null);
	const [isOpenChatList, setOpenChatList] = useState<boolean>(!!activeConversationId)

	const [_selectedConversation, setSelectedConversation] =
		useState<ConversationItem | null>(null);

	const { addQueryParams } = useQueryParamUtils();

	useEffect(() => {
		const fetchMessages = async () => {
			try {
				await mutateAsync({
					toUserId: doctorId as string,
					type: ChatVisibility.PRIVATE,
					size: 50,
					page: 0,
				});
			} catch (error) {
				console.error("Error fetching messages:", error);
			}
		};

		if (doctorId) {
			fetchMessages();
		}
	}, [doctorId, mutateAsync]);

	const {
		data: chatList,
		fetchNextPage,
		hasNextPage,
		isFetchingNextPage,
		isLoading,
	} = useGetChatList({
		size: 10, // Load 10 chats per page
	});

	// Track if we should load more
	const [isLoadMoreEnabled, setIsLoadMoreEnabled] = useState(false);

	// Enable load more only after initial render
	useEffect(() => {
		const timer = setTimeout(() => {
			setIsLoadMoreEnabled(true);
		}, 1000); // Wait 1 second before enabling load more

		return () => clearTimeout(timer);
	}, []);

	useEffect(() => {
		if (!loadMoreRef.current || !containerRef.current || !hasNextPage) {
			return;
		}

		// Don't setup observer until user has scrolled at least once
		let hasUserScrolled = false;

		const handleFirstScroll = () => {
			hasUserScrolled = true;
			containerRef.current?.removeEventListener("scroll", handleFirstScroll);
		};

		containerRef.current?.addEventListener("scroll", handleFirstScroll);

		// Setup observer after a delay and only if user scrolled
		const timer = setTimeout(() => {
			if (!hasUserScrolled) return;

			const observer = new IntersectionObserver(
				(entries) => {
					const first = entries[0];
					if (first.isIntersecting && hasNextPage && !isFetchingNextPage) {
						fetchNextPage();
					}
				},
				{
					root: containerRef.current,
					rootMargin: "50px",
					threshold: 0.5,
				},
			);

			const currentRef = loadMoreRef.current;
			if (currentRef) {
				observer.observe(currentRef);
			}

			return () => {
				if (currentRef) {
					observer.unobserve(currentRef);
				}
			};
		}, 2000); // Wait 2 seconds before enabling

		return () => {
			clearTimeout(timer);
			containerRef.current?.removeEventListener("scroll", handleFirstScroll);
		};
	}, [fetchNextPage, hasNextPage, isFetchingNextPage]);

	const handleScroll = useCallback(() => {
		if (
			!containerRef.current ||
			!hasNextPage ||
			isFetchingNextPage ||
			!isLoadMoreEnabled
		) {
			return;
		}

		const container = containerRef.current;
		const { scrollTop, scrollHeight, clientHeight } = container;
		const scrollPosition = scrollTop + clientHeight;

		// Load more when scrolled to 80% of container
		if (
			scrollPosition >= scrollHeight * 0.8 &&
			hasNextPage &&
			!isFetchingNextPage
		) {
			fetchNextPage();
		}
	}, [fetchNextPage, hasNextPage, isFetchingNextPage, isLoadMoreEnabled]);

	// Add scroll event listener
	useEffect(() => {
		const container = containerRef.current;
		if (!container) return;

		container.addEventListener("scroll", handleScroll);

		return () => {
			container.removeEventListener("scroll", handleScroll);
		};
	}, [handleScroll]);

	const allConversations = useMemo(() => {
		if (!chatList?.pages) return [];

		return chatList.pages.flatMap((page) => page.data.object);
	}, [chatList]);

	// Find selected chat from all conversations
	const selectedChat = activeConversationId
		? allConversations.find((chat) => String(chat.id) === activeConversationId)
		: null;

	function onSelectConversation(id: string) {
		setActiveConversationId(id);
		addQueryParams({ doctorId: id });

		const selected = allConversations.find((chat) => String(chat.id) === id);
		setSelectedConversation(selected || null);
	}

	useEffect(() => {
		if (doctorId) {
			const conversation = allConversations.find(
				(chat) => String(chat.id) === doctorId,
			);

			if (conversation) {
				setActiveConversationId(doctorId);
				setSelectedConversation(conversation);
			}
		}
	}, [doctorId, allConversations]);

	console.log(isOpenChatList);

	return (
		<PageWrapper className="flex w-full h-[calc(100vh-6rem)] overflow-hidden bg-background rounded-lg">
			<div
				ref={containerRef}
				id="messages-list"
				className={cn(
					"w-full md:max-w-96 shrink-0 block h-full overflow-y-auto transition-all delay-150 duration-150",
					!activeConversationId && isOpenChatList && "w-full",
					activeConversationId && "w-0",
					"md:w-full md:max-w-96"
				)}
			>
				{isLoading && allConversations.length === 0 ? (
					<div className="space-y-2 hidden md:block">
						<div className="px-4 pb-2 pt-4">
							<div className="flex items-center justify-between">
								<h1 className="text-xl font-bold text-foreground">
									{t("dashboard.messages.conversations")}
								</h1>
							</div>
						</div>

						<div className="px-4">
							<Tabs
								value={"all"}
							>
								<TabsList className="w-full">
									<TabsTrigger value="all" className="flex-1">
										{t("dashboard.messages.all")}
										<span className="ml-2 text-xs text-muted-foreground"> 0 </span>
									</TabsTrigger>
									<TabsTrigger value="unread" className="flex-1 relative">
										{t("dashboard.messages.unread")}
										<span className="ml-2 text-xs">0</span>
									</TabsTrigger>
								</TabsList>
							</Tabs>
						</div>
						<div className="space-y-2 px-2">
							{
								Array.from({ length: 5 }).map((_, idx) => (
									<ConversationSkeleton key={idx} />
								))
							}
						</div>
					</div>
				) : null}

				{allConversations.length > 0 && (
					<div ref={loadMoreRef} className="h-full">
						<ConversationList
							conversations={allConversations}
							activeId={activeConversationId}
							onSelect={onSelectConversation}
							isOpenChatList={isOpenChatList}
							setOpenChatList={() => setOpenChatList(false)}
						/>

						{/* LOAD MORE */}
						{isFetchingNextPage && (
							<>
								<ConversationList
									conversations={allConversations}
									activeId={activeConversationId}
									onSelect={onSelectConversation}
									isOpenChatList={isOpenChatList}
									setOpenChatList={() => { setOpenChatList(prev => !prev); setActiveConversationId(null); }}
								/>
								<div className="px-2 space-y-2" ref={loadMoreRef}>
									<ConversationSkeleton />
									<ConversationSkeleton />
								</div>
							</>
						)}
					</div>
				)}


				{!isLoading && allConversations.length === 0 && (
					<div className="flex items-center justify-center h-full">
						<div className="text-muted-foreground">
							No conversations yet
						</div>
					</div>
				)}
			</div>

			<div
				className={cn(
					"min-w-0 h-full flex-1",
					!activeConversationId && "hidden md:flex"
				)}
			>
				{selectedChat ? (
					<ChatArea
						conversationItem={selectedChat}
						messages={messagesData?.data?.object as MessageType[]}
						isOpenChatList={isOpenChatList}
						setOpenChatList={() => setOpenChatList(true)}
					/>
				) : (
					<div className="flex items-center justify-center h-full">
						<div className="text-muted-foreground">
							Select a conversation to start messaging
						</div>
					</div>
				)}
			</div>

		</PageWrapper>
	);
}
