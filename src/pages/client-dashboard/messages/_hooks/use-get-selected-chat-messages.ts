import { useEffect, useState } from "react";
import { MessengerDBService } from "../../../../db/db-instance";
import { useStompSocket } from "../../../../hooks/socket/use-general-socket";
import { useAuthStore } from "../../../../stores/auth-store";
import type { ConversationItem } from "../../../../types/_authenticated/messenger/chat";

interface UseGetSelectedChatMessagesProps {
	selectedChat: ConversationItem;
}

let messageSubscription = null;
let totalMessagePages = 0;

export default function useGetSelectedChatMessages({
	selectedChat,
}: UseGetSelectedChatMessagesProps) {
	const { client } = useStompSocket();
	const [messageList, setMessageList] = useState([]);
	const [messagesLoading, setMessagesLoading] = useState<boolean>(false);

	const {
		auth: { user },
	} = useAuthStore();

	useEffect(() => {
		if (selectedChat && user?.id) {
			const userId = user?.id;

			messageSubscription = client?.subscribe(
				`/topic/message/list/${userId}/${selectedChat?.id}`,
				(messages) => {
					const chatMessages = JSON.parse(messages.body);

					console.log(chatMessages);

					const chat = { ...selectedChat, ...chatMessages };
					totalMessagePages = chatMessages.totalPages;

					setMessagesLoading(false);

					if (selectedChat?.count > 0) {
						const lastMessage = chatMessages.object[chatMessages.object.length - 1];

						const data = JSON.stringify({ page: 1, size: 30 });
						client.send(`/chat/list`, {}, data);

						const messageContent = JSON.stringify({
							id: lastMessage?.chatId,
							chatStatus: "READ",
							type: selectedChat?.type,
						});

						client?.send(`/addOrReadMessage`, {}, messageContent);
					}

					setChatMessages(chat).then((messages) => {
						setMessageList(messages);
					});
				},
			);
		}
	}, [selectedChat]);

	return { messageList, messagesLoading };
}

export const hasCachedChat = async (id: number) => {
	const messengerDb = new MessengerDBService();
	return await messengerDb.getChat(id);
};

export const setChatMessages = async (chat: ConversationItem) => {
	const messengerDb = new MessengerDBService();
	const isChatExists = await hasCachedChat(chat.id);
	const cachedList = isChatExists ? isChatExists.messages : [];

	const messages = [...cachedList, ...chat.object];
	const sortedMessages = messages
		.sort((prev, curr) => prev.chatId - curr.chatId)
		.filter((item, index, list) => item.chatId !== list[index + 1]?.chatId);

	const data = { messages: sortedMessages, ...chat, object: null };

	if (!isChatExists) {
		await messengerDb.saveChat(data);
	} else {
		await messengerDb.updateChat(chat.id, data);
	}

	return sortedMessages;
};
