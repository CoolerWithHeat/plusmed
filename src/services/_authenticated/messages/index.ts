import { useInfiniteQuery, useMutation, useQuery } from "@tanstack/react-query";
import { useMemo } from "react";
import type { ChatForPayEnum, ChatVisibility } from "@/enums/chat-enum";
import { apiConfig } from "@/services/axios";
import type { ChatMessage } from "@/types/_authenticated/chat";
import type { ApiResponse } from "../../../api-response";
import type { IChatResult } from "../../../types/_authenticated/messenger/chat";

interface IMessageResponse {
	toUserId: number;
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
			enabled: !!params?.toUserId,
			refetchInterval: 5 * 60 * 1000,
			gcTime: 10 * 60 * 1000,
		});
	}

	public static async getChatList(
		params: IChatListParams,
	): Promise<IChatResult> {
		const res = await apiConfig.post("/chat/list", params);
		return res.data;
	}

	public useGetChatList(params: Omit<IChatListParams, "page">) {
		const stableParams = useMemo(() => params, [JSON.stringify(params)]);

		return useInfiniteQuery<IChatResult>({
			queryKey: ["get-chat-list", stableParams], // Stable queryKey
			queryFn: ({ pageParam }) => {
				return MessagesService.getChatList({
					...stableParams,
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
			staleTime: 5 * 60 * 1000, // 5 daqiqa staleTime qo'shing
			gcTime: 10 * 60 * 1000, // 10 daqiqa garbage collection time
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
