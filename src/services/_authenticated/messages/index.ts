import { useInfiniteQuery, useMutation, useQuery } from "@tanstack/react-query";
import type { ChatForPayEnum } from "@/enums/chat-enum";
import { apiConfig } from "@/services/axios";
import type { ChatMessage } from "@/types/_authenticated/chat";
import type { ApiResponse } from "../../../api-response";
import type { IChatResult } from "../../../types/_authenticated/messenger/chat";

interface IMessageResponse {
	toUserId: string;
	type: "PUBLIC" | "PRIVATE" | "GROUP";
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

interface ISpamParams {
	chatId?: string | null;
	toUserId?: string | null;
	reason?: string;
	type?: "CHAT" | "CHAT_GROUP";
}

export class MessagesService {
	public static async getAllMessages(
		params: IMessageResponse,
	): Promise<ApiResponse<{ object: Array<ChatMessage>; isFeedback: boolean }>> {
		const response = await apiConfig.post("/message/list", params);
		return response.data;
	}

	public useGetMessages(params: IMessageResponse) {
		return useQuery({
			queryKey: ["get-messages", params],
			queryFn: () => MessagesService.getAllMessages(params),
			refetchInterval: 1000,
			refetchIntervalInBackground: true,
			enabled: !!params?.toUserId,
		});
	}

	public static async getChatList(
		params: IChatListParams,
	): Promise<IChatResult> {
		const res = await apiConfig.post("/chat/list", params);
		return res.data;
	}

	public useGetChatList(params: Omit<IChatListParams, "page">) {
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

	public static async spam(params: ISpamParams) {
		const response = await apiConfig.post("/common/chatGroupSpam", params);
		return response.data;
	}

	public useSpam() {
		return useMutation({
			mutationKey: ["spam"],
			mutationFn: (params: ISpamParams) => MessagesService.spam(params),
		});
	}
}
