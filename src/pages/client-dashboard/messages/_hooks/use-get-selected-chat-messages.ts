import { MessengerDBService } from "@/db/db-instance";

export const hasCachedChat = async (id: number) => {
	const messengerDb = new MessengerDBService();
	return await messengerDb.getChat(id);
};

export const setChatMessages = async (chat: any) => {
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
