import type { ChatForPayEnum, ChatVisibility } from "@/enums/chat-enum";
import { apiConfig } from "@/services/axios";
import type { ChatMessage } from "@/types/_authentificated/chat";
import { useInfiniteQuery, useMutation } from "@tanstack/react-query";
import type { GlobalRoleEnum } from "../../../enums/roles";
import type { IChatResult } from "../../../types/_authentificated/messanger/chat";

interface IMessageResponse {
	toUserId: string;
	type: ChatVisibility;
	page?: number;
	size: number;
}

interface IPayForChat {
	doctorId: string;
	cardId: string;
	amount: number;
	type: ChatForPayEnum;
}

interface IChatListParams {
	name?: string;
	page?: number;
	size?: number;
}

export interface IChat {
	id: number;
	name?: string;
	age?: number;
	roleName?: GlobalRoleEnum | string;
	type?: ChatVisibility | string;

	count?: number; // unread messages
	lastText?: string;
	lastConversationTime?: string; // ISO date

	isChatActive?: boolean;
	isEnoughMoney?: boolean;
	isOnline?: boolean | null;

	lastSeen?: string | null;
	imageUrl?: string | null;
	speciality?: string | null;
	fee?: number | null;
	status?: string | null;
}

export class MessagesService {
	public static async getAllMessages(
		params: IMessageResponse,
	): Promise<ChatMessage[]> {
		const response = await apiConfig.post("/message/list", params);
		return response.data;
	}

	public useGetMessages() {
		return useMutation({
			mutationFn: (params: IMessageResponse) =>
				MessagesService.getAllMessages(params),
			mutationKey: ["get-messages"],
		});
	}

	public static async getChatList(
		params: IChatListParams,
	): Promise<IChatResult> {
		const res = await apiConfig.post("/chat/list", params);
		return res.data;
	}

	public useGetChatList(params: IChatListParams) {
		return useInfiniteQuery<IChatResult>({
			queryKey: ["get-chat-list", params],
			queryFn: ({ pageParam }) => {
				return MessagesService.getChatList({
					...params,
					page: pageParam as number,
				});
			},
			getNextPageParam: (lastPage, allPages) => {
				const currentPage = allPages.length;
				const totalPages: number = lastPage?.data?.totalPages || 1;

				if (currentPage < totalPages) {
					return currentPage + 1;
				}

				return null;
			},
			initialPageParam: 1,
		});
	}

	public static async payForChat(params: IPayForChat): Promise<void> {
		const response = await apiConfig.post("/message/pay", params);
		return response.data;
	}

	public usePayForChat() {
		return useMutation({
			mutationFn: (params: IPayForChat) => MessagesService.payForChat(params),
			mutationKey: ["pay-for-chat"],
		});
	}
}
