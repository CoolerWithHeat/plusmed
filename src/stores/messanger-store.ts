import { create } from "zustand";
import type { MessageType } from "@/types/_authenticated/messenger/message";

interface IMessagesOnToday {
	isToday?: boolean;
	content: MessageType[];
	length?: number;
}
interface MessangerState {
	status: "SEND" | "DELETE" | "GET" | "UPDATE" | "READ";
	setStatus: (status: "SEND" | "DELETE" | "GET" | "UPDATE" | "READ") => void;

	messages: MessageType[];
	setMessages: (messages: MessageType[]) => void;
	addMessage: (message: MessageType) => void;
	updateMessage: (message: MessageType) => void;
	removeMessage: (messageId: number) => void;
	clearMessages: () => void;

	replyMessage: MessageType | null;
	setReplyMessage: (message: MessageType) => void;
	clearReplyMessage: () => void;

	replyId: number | null;
	setReplyId: (chatId: number | null) => void;

	messagesOnToday: IMessagesOnToday;
	setTodayMessage: (groudMessages: {
		date: string;
		content: MessageType[];
	}) => void;
}

export const useMessangerStore = create<MessangerState>((set) => ({
	status: "GET",
	messages: [],
	replyMessage: null,
	replyId: null,
	messagesOnToday: {
		isToday: false,
		content: [],
		length: 0,
	},

	setMessages: (messages) => set({ messages }),

	addMessage: (message) =>
		set((state) => ({
			messages: [...state.messages, message],
		})),

	updateMessage: (message) =>
		set((state) => ({
			messages: state.messages.map((msg) =>
				msg.chatId === message.chatId ? message : msg,
			),
		})),

	removeMessage: (messageId) =>
		set((state) => ({
			messages: state.messages.filter((msg) => msg.chatId !== messageId),
		})),

	setReplyMessage: (message) => set(() => ({ replyMessage: message })),

	clearMessages: () => set({ messages: [] }),
	clearReplyMessage: () => set({ replyMessage: null }),

	setStatus: (status) => set({ status }),

	setReplyId: (chatId) => set({ replyId: chatId }),

	setTodayMessage: (groupMessages) =>
		set((state) => ({
			messagesOnToday: {
				...state.messagesOnToday,
				isToday: groupMessages.date === "today",
				content: groupMessages.content,
				length: groupMessages.content.length,
			},
		})),
}));
