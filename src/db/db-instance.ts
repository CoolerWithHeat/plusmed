import { hasCachedChat } from "@/pages/client-dashboard/messages/_hooks/use-get-selected-chat-messages";
import type { ConversationItem } from "../types/_authenticated/messenger/chat";
import db from "./messages-db";

export interface MessengerService {
	getChat: (
		id: string | number,
	) => Promise<ConversationItem | undefined | Error>;
	saveChat: (data: ConversationItem) => Promise<string | number | Error>;
	updateChat: (
		id: string | number,
		data: Partial<ConversationItem>,
	) => Promise<number | Error>;
	deleteDatabase: () => Promise<undefined | Error>;
}

export default function createMessengerService(): MessengerService {
	const table = db.messenger;

	const getChat = async (
		id: string | number,
	): Promise<ConversationItem | undefined | Error> => {
		try {
			return await table.get(id);
		} catch (error) {
			return error as Error;
		}
	};

	const saveChat = async (
		data: ConversationItem,
	): Promise<string | number | Error> => {
		try {
			return await table.add(data);
		} catch (error) {
			return error as Error;
		}
	};

	const updateChat = async (
		id: string | number,
		data: Partial<ConversationItem>,
	): Promise<number | Error> => {
		try {
			return await table.update(id, data);
		} catch (error) {
			return error as Error;
		}
	};

	const deleteDatabase = async (): Promise<undefined | Error> => {
		try {
			await db.delete();
		} catch (error) {
			return error as Error;
		}
	};

	return { getChat, saveChat, updateChat, deleteDatabase };
}

export class MessengerDBService {
	private readonly table;

	constructor() {
		this.table = db.messenger;
	}

	async getChat(id: string | number): Promise<ConversationItem | undefined> {
		try {
			return await this.table.get(id);
		} catch (error) {
			console.error("Failed to get chat:", error);
			throw error;
		}
	}

	async saveChat(data: ConversationItem): Promise<string | number> {
		try {
			return await this.table.add(data);
		} catch (error) {
			console.error("Failed to save chat:", error);
			throw error;
		}
	}

	async updateChat(
		id: string | number,
		data: Partial<ConversationItem>,
	): Promise<number> {
		try {
			return await this.table.update(id, data);
		} catch (error) {
			console.error("Failed to update chat:", error);
			throw error;
		}
	}

	async deleteChat(id: string | number): Promise<void> {
		try {
			await this.table.delete(id);
		} catch (error) {
			console.error("Failed to delete chat:", error);
			throw error;
		}
	}

	async clearAllChats(): Promise<void> {
		try {
			await this.table.clear();
		} catch (error) {
			console.error("Failed to clear chats:", error);
			throw error;
		}
	}

	async deleteDatabase(): Promise<void> {
		try {
			await db.delete();
		} catch (error) {
			console.error("Failed to delete database:", error);
			throw error;
		}
	}
}

export const getCachedMessages = async (chat: ConversationItem) => {
	const cachedData = await hasCachedChat(chat.id);

	if (cachedData) {
		return {
			messages: cachedData.messages,
		};
	}

	return { messages: [], currentPage: 1 };
};
