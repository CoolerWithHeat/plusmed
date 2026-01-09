import { useCallback, useEffect, useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import { useStompSocket } from "@/hooks/socket/use-general-socket";
import {
	type ChatbotMessage,
	ChatbotService,
	type GetMessagesParams,
	WEB_ASSISTANT_ID,
} from "@/services/_authenticated/chatbot";
import { useAuthStore } from "@/stores/auth-store";

interface UseChatbotReturn {
	messages: ChatbotMessage[];
	isLoading: boolean;
	isSending: boolean;
	isConnected: boolean;
	error: Error | null;
	sendMessage: (message: string) => void;
	loadMoreMessages: () => Promise<void>;
	hasMoreMessages: boolean;
}

export function useChatbot(): UseChatbotReturn {
	const { t } = useTranslation("errors.browser-check-support");
	const { client, connected, publish, subscribe } = useStompSocket();
	const {
		auth: { user },
	} = useAuthStore();

	const [messages, setMessages] = useState<ChatbotMessage[]>([]);
	const [isLoading, setIsLoading] = useState(true);
	const [isSending, setIsSending] = useState(false);
	const [error, setError] = useState<Error | null>(null);
	const [currentPage, setCurrentPage] = useState(1);
	const [totalPages, setTotalPages] = useState(1);

	const subscriptionRef = useRef<{ unsubscribe: () => void } | null>(null);
	const hasLoadedInitial = useRef(false);

	const userId = user?.id;

	const loadMessages = useCallback(
		async (page = 1, append = false) => {
			if (!userId) return;

			try {
				setIsLoading(true);
				setError(null);

				const params: GetMessagesParams = {
					toUserId: WEB_ASSISTANT_ID,
					type: "PRIVATE",
					page,
					size: 50,
				};

				const response = await ChatbotService.getMessageList(params);

				if (response?.data?.object) {
					const newMessages = response.data.object;

					setMessages((prev) => {
						if (append) {
							const existingIds = new Set(prev.map((m) => m.chatId));
							const uniqueNewMessages = newMessages.filter(
								(m) => !existingIds.has(m.chatId),
							);
							return [...prev, ...uniqueNewMessages];
						}
						return newMessages;
					});

					setCurrentPage(response.data.currentPage || page);
					setTotalPages(response.data.totalPages || 1);
				}
			} catch (err) {
				console.error(t("failed_to_load_chatbot_messages"), err);
				setError(err as Error);
			} finally {
				setIsLoading(false);
			}
		},
		[userId],
	);

	const loadMoreMessages = useCallback(async () => {
		if (currentPage < totalPages) {
			await loadMessages(currentPage + 1, true);
		}
	}, [currentPage, totalPages, loadMessages]);

	const sendMessage = useCallback(
		(message: string) => {
			if (!message.trim() || !userId || !connected || !client) {
				console.warn(t("cannot_send_message"));
				return;
			}

			setIsSending(true);

			const messageContent = JSON.stringify({
				toUserId: WEB_ASSISTANT_ID,
				message: message.trim(),
				chatStatus: "SENT",
			});

			try {
				publish("/addOrReadMessage", messageContent);

				const optimisticMessage: ChatbotMessage = {
					chatId: Date.now(),
					fromUserId: userId,
					toUserId: WEB_ASSISTANT_ID,
					message: message.trim(),
					createdDate: new Date().toISOString(),
					isNotification: false,
					messageType: "1",
					chatStatus: "SENT",
				};

				setMessages((prev) => [optimisticMessage, ...prev]);
			} catch (err) {
				console.error(t("failed_to_send_message"), err);
				setError(err as Error);
			} finally {
				setIsSending(false);
			}
		},
		[userId, connected, client, publish],
	);

	useEffect(() => {
		if (!userId || !connected || !client?.connected) {
			return;
		}

		if (subscriptionRef.current) {
			subscriptionRef.current.unsubscribe();
			subscriptionRef.current = null;
		}

		try {
			const subscription = subscribe(
				`/topic/message/list/${userId}/${WEB_ASSISTANT_ID}`,
				(message) => {
					try {
						const chatMessages = JSON.parse(message.body);

						if (chatMessages?.object && Array.isArray(chatMessages.object)) {
							setMessages((prev) => {
								const newMessages = chatMessages.object as ChatbotMessage[];
								const existingIds = new Set(prev.map((m) => m.chatId));
								const uniqueNewMessages = newMessages.filter(
									(m) => !existingIds.has(m.chatId),
								);

								const merged = [...uniqueNewMessages, ...prev].sort(
									(a, b) =>
										new Date(b.createdDate).getTime() - new Date(a.createdDate).getTime(),
								);

								return merged;
							});

							if (chatMessages.object.length > 0) {
								const lastMessage = chatMessages.object[chatMessages.object.length - 1];
								if (lastMessage?.chatId) {
									const readContent = JSON.stringify({
										id: lastMessage.chatId,
										chatStatus: "READ",
										type: "PRIVATE",
									});
									publish("/addOrReadMessage", readContent);
								}
							}
						}
					} catch (parseError) {
						console.error(t("failed_to_parse_chatbot_message"), parseError);
					}
				},
			);

			subscriptionRef.current = subscription || null;
		} catch (err) {
			console.error(t("failed_to_subscribe_to_chatbot_messages"), err);
			setError(err as Error);
		}

		return () => {
			if (subscriptionRef.current) {
				subscriptionRef.current.unsubscribe();
				subscriptionRef.current = null;
			}
		};
	}, [userId, connected, client?.connected, subscribe, publish]);

	useEffect(() => {
		if (userId && !hasLoadedInitial.current) {
			hasLoadedInitial.current = true;
			loadMessages(1, false);
		}
	}, [userId, loadMessages]);

	return {
		messages,
		isLoading,
		isSending,
		isConnected: connected,
		error,
		sendMessage,
		loadMoreMessages,
		hasMoreMessages: currentPage < totalPages,
	};
}
