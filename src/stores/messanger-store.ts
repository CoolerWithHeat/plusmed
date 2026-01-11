import type { MessageType } from "@/types/_authenticated/messenger/message";
import { create } from "zustand";

interface MessangerState {
	messages: MessageType[];
	setMessages: (messages: MessageType[]) => void;
	addMessage: (message: Partial<MessageType>) => void;
	updateMessage: (message: MessageType) => void;
	removeMessage: (chatId: number) => void;

	replyMessage: MessageType | null;
	setReplyMessage: (message: MessageType) => void;
	clearReplyMessage: () => void;

	replyId: number | null;
	setReplyId: (chatId: number | null) => void;

}

export const useMessangerStore = create<MessangerState>((set) => ({
	messages: [],
	replyMessage: null,
	replyId: null,

	setMessages: (messages) => set({ messages }),

	addMessage: (message) =>
		set((state) => ({
			messages: [...state.messages, message as MessageType],
		})),

	updateMessage: (message) =>
		set((state) => ({
			messages: state.messages.map((msg) =>
				msg.chatId === message.chatId ? message : msg,
			),
		})),

	removeMessage: (chatId) =>
		set((state) => ({
			messages: state.messages.filter((msg) => msg.chatId !== chatId),
		})),

	setReplyMessage: (message) => set(() => ({ replyMessage: message })),

	clearReplyMessage: () => set({ replyMessage: null }),


	setReplyId: (chatId) => set({ replyId: chatId }),
}));
