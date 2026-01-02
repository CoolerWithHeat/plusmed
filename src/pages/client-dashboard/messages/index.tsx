import PageWrapper from "@/components/common/page-wrapper";
import { ChatVisibility } from "@/enums/chat-enum";
import { MessagesService } from "@/services/_authenticated/messages";
import { useEffect, useRef, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { useQueryParamUtils } from "../../../hooks/use-query-param-utils";
import { ChatArea } from "./_components/chat-area";
import { ConversationList } from "./_components/conversation-list";

const { useGetMessages, useGetChatList } = new MessagesService();

export default function MessagesPage() {
	const loadMoreRef = useRef<HTMLDivElement | null>(null);
	const [searchParams] = useSearchParams();
	const doctorId = searchParams.get("doctorId");

	const { mutateAsync } = useGetMessages();

	const [activeConversation, setActiveConversation] = useState<string | null>(
		doctorId ?? null,
	);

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
		fetchMessages();
	}, [doctorId, mutateAsync]);

	const {
		data: chatList,
		fetchNextPage,
		hasNextPage,
		isFetchingNextPage,
	} = useGetChatList({
		page: 1,
		size: 12,
	});

	useEffect(() => {
		if (!loadMoreRef.current) return;

		const observer = new IntersectionObserver(
			(entries) => {
				const first = entries[0];
				if (first.isIntersecting && hasNextPage && !isFetchingNextPage) {
					fetchNextPage();
				}
			},
			{
				root: null,
				rootMargin: "10px",
				threshold: 0,
			},
		);

		observer.observe(loadMoreRef.current);

		return () => {
			observer.disconnect();
		};
	}, [fetchNextPage, hasNextPage, isFetchingNextPage]);

	const selectedChat = activeConversation
		? chatList?.pages
				?.flatMap((page) => page.data.object)
				.find((chat) => String(chat.id) === activeConversation)
		: null;

	function onSelectConversation(id: string) {
		setActiveConversation(id);
		addQueryParams({ doctorId: id });
	}

	return (
		<PageWrapper className="flex w-full h-[calc(100vh-6rem)] overflow-hidden bg-background rounded-lg">
			<div className="w-80 shrink-0 hidden md:block h-full">
				{chatList?.pages && chatList.pages.length > 0 ? (
					<>
						<ConversationList
							conversations={chatList?.pages?.[0]?.data?.object}
							activeId={activeConversation}
							onSelect={onSelectConversation}
						/>
						<div ref={loadMoreRef} className="w-full h-10" />
					</>
				) : null}
			</div>

			<div className="flex-1 min-w-0 h-full">
				{selectedChat && (
					<ChatArea
						contactName={selectedChat.name}
						contactAvatar={selectedChat.imageUrl as string}
						messages={[]}
						dateSeparator={selectedChat.lastConversationTime}
					/>
				)}
			</div>
		</PageWrapper>
	);
}
