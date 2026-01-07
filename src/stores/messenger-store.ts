import { create } from "zustand";
import type { MessageType } from "@/types/_authenticated/messenger/message";

interface MessengerState {
	status: "SEND" | "DELETE" | "GET" | "UPDATE";
	messages: MessageType[];
	setMessages: (messages: MessageType[]) => void;
	addMessage: (message: MessageType) => void;
	removeMessage: (messageId: number) => void;
	clearMessages: () => void;
	setStatus: (status: "SEND" | "DELETE" | "GET" | "UPDATE") => void;
}

export const useMessengerStore = create<MessengerState>((set) => ({
	messages: [],
	status: "GET",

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
	setStatus: (status) => set({ status }),
}));
