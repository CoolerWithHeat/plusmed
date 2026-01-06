import { MessengerDBService } from "@/db/db-instance";

export const hasCachedChat = async (id: number) => {
	const messengerDb = new MessengerDBService();
	return await messengerDb.getChat(id);
};
