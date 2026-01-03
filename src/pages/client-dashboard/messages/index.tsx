import PageWrapper from "@/components/common/page-wrapper";
import { ChatVisibility } from "@/enums/chat-enum";
import { MessagesService } from "@/services/_authenticated/messages";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { useQueryParamUtils } from "../../../hooks/use-query-param-utils";
import { useAuthStore } from "../../../stores/auth-store";
import type { ConversationItem } from "../../../types/_authenticated/messenger/chat";
import type { MessageType } from "../../../types/_authenticated/messenger/message";
import { ChatArea } from "./_components/chat-area";
import { ConversationList } from "./_components/conversation-list";

const { useGetMessages, useGetChatList } = new MessagesService();

export default function MessagesPage() {
	const containerRef = useRef<HTMLDivElement | null>(null);
	const loadMoreRef = useRef<HTMLDivElement | null>(null);
	const [searchParams] = useSearchParams();
	const doctorId = searchParams.get("doctorId");

	const { mutateAsync, data: messagesData } = useGetMessages();

	const {
		auth: { user },
	} = useAuthStore();

	const [activeConversationId, setActiveConversationId] = useState<
		string | null
	>(doctorId ?? null);

	console.log(messagesData?.data?.object);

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
					threshold: 0.5, // Higher threshold = need to scroll more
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

	// Reset scroll position when conversations change
	useEffect(() => {
		if (containerRef.current && allConversations.length > 0) {
			// Scroll to top when new conversations are loaded
			containerRef.current.scrollTop = 0;
		}
	}, [allConversations]);

	return (
		<PageWrapper className="flex w-full h-[calc(100vh-6rem)] overflow-hidden bg-background rounded-lg">
			<div
				ref={containerRef}
				id="messages-list"
				className="w-80 shrink-0 hidden md:block h-full overflow-y-auto"
			>
				{allConversations.length > 0 ? (
					<>
						<ConversationList
							conversations={allConversations}
							activeId={activeConversationId}
							onSelect={onSelectConversation}
						/>

						{hasNextPage && (
							<div
								ref={loadMoreRef}
								className="w-full min-h-[20px] flex items-center justify-center py-2"
							>
								{isFetchingNextPage ? (
									<div className="text-sm text-muted-foreground bg-background px-2 py-1 rounded shadow-sm">
										Loading more...
									</div>
								) : (
									<div className="text-sm text-muted-foreground">↓ Scroll for more</div>
								)}
							</div>
						)}

						{!hasNextPage && allConversations.length > 0 && (
							<div className="text-sm text-muted-foreground text-center p-4">
								No more conversations
							</div>
						)}
					</>
				) : !isLoading ? (
					<div className="flex items-center justify-center h-full">
						<div className="text-muted-foreground">No conversations yet</div>
					</div>
				) : (
					<div className="flex items-center justify-center h-full">
						<div className="text-muted-foreground">Loading conversations...</div>
					</div>
				)}
			</div>

			<div className="flex-1 min-w-0 h-full">
				{selectedChat ? (
					<ChatArea
						currentUserId={user?.id}
						conversationItem={selectedChat}
						messages={messagesData?.data?.object as MessageType[]}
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
