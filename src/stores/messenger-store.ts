import { create } from "zustand";
import type { MessageType } from "@/types/_authenticated/messenger/message";

interface MessengerState {
	messages: MessageType[];
	setMessages: (messages: MessageType[]) => void;
	addMessage: (message: MessageType) => void;
	removeMessage: (messageId: number) => void;
	clearMessages: () => void;
}

export const useMessengerStore = create<MessengerState>((set) => ({
	messages: [],

	setMessages: (messages) => set({ messages }),

	addMessage: (message) =>
		set((state) => ({
			messages: [...state.messages, message],
		})),

	removeMessage: (messageId) =>
		set((state) => ({
			messages: state.messages.filter((msg) => msg.chatId !== messageId),
		})),

	clearMessages: () => set({ messages: [] }),
}));
