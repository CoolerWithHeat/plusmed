import { useEffect, useRef, useState } from "react";
import { MessengerDBService } from "../../../../db/db-instance";
import { useStompSocket } from "../../../../hooks/socket/use-general-socket";
import { useAuthStore } from "../../../../stores/auth-store";
import type { ConversationItem } from "../../../../types/_authenticated/messenger/chat";

interface UseGetSelectedChatMessagesProps {
	selectedChat: ConversationItem;
}

export default function useGetSelectedChatMessages({
	selectedChat,
}: UseGetSelectedChatMessagesProps) {
	const { client } = useStompSocket();
	const [messageList, setMessageList] = useState([]);
	const [messagesLoading, setMessagesLoading] = useState<boolean>(false);
	const subscriptionRef = useRef<{ unsubscribe: () => void } | null>(null);

	const {
		auth: { user },
	} = useAuthStore();

	useEffect(() => {
		// Cleanup previous subscription on unmount or when dependencies change
		return () => {
			if (subscriptionRef.current) {
				subscriptionRef.current.unsubscribe();
				subscriptionRef.current = null;
			}
		};
	}, []);

	useEffect(() => {
		if (selectedChat && user?.id && client?.connected) {
			const userId = user?.id;

			// Unsubscribe from previous subscription if exists
			if (subscriptionRef.current) {
				subscriptionRef.current.unsubscribe();
			}

			try {
				// Check if client is connected before subscribing
				if (!client.connected) {
					console.warn("STOMP client is not connected");
					return;
				}

				const subscription = client.subscribe(
					`/topic/message/list/${userId}/${selectedChat?.id}`,
					(messages) => {
						const chatMessages = JSON.parse(messages.body);
						console.log("Received messages:", chatMessages);

						const chat = { ...selectedChat, ...chatMessages };
						console.log("Chat with messages", chat);

						setMessagesLoading(false);

						if (selectedChat?.count > 0) {
							const lastMessage = chatMessages.object[chatMessages.object.length - 1];

							const data = JSON.stringify({ page: 1, size: 30 });

							// Check connection before publishing
							if (client.connected) {
								client.publish({
									destination: `/chat/list`,
									body: data,
								});

								const messageContent = JSON.stringify({
									id: lastMessage?.chatId,
									chatStatus: "READ",
									type: selectedChat?.type,
								});

								client.publish({
									destination: `/addOrReadMessage`,
									body: messageContent,
								});
							}
						}

						// TODO: implement set messages
					},
				);

				// Store subscription for cleanup
				subscriptionRef.current = subscription;
			} catch (error) {
				console.error("Error subscribing to messages:", error);
				setMessagesLoading(false);
			}
		} else {
			// Reset if conditions aren't met
			setMessageList([]);
			setMessagesLoading(false);
		}

		// Cleanup on dependency change
		return () => {
			if (subscriptionRef.current) {
				subscriptionRef.current.unsubscribe();
				subscriptionRef.current = null;
			}
		};
	}, [selectedChat, client, user?.id]);

	return { messageList, messagesLoading };
}

export const hasCachedChat = async (id: number) => {
	const messengerDb = new MessengerDBService();
	return await messengerDb.getChat(id);
};
