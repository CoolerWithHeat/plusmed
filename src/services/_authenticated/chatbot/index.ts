import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { socketConfig } from "@/constants/socket-url";
import { apiConfig } from "@/services/axios";
import type { ApiResponse } from "../../../api-response";

// Types for chatbot messages
export interface ChatbotMessage {
	chatId: number;
	fromUserId: number;
	toUserId: number;
	message: string;
	createdDate: string;
	isNotification: boolean;
	messageType: string;
	chatStatus?: string;
	documentUrl?: string | null;
	imageThumbnailUrl?: string | null;
}

export interface ChatbotMessageListResponse {
	object: ChatbotMessage[];
	currentPage: number;
	totalPages: number;
}

export interface SendMessageParams {
	toUserId: number;
	message: string;
	chatStatus: "SENT" | "READ";
}

export interface GetMessagesParams {
	toUserId: number;
	type: "PRIVATE";
	page?: number;
	size?: number;
}

export interface UploadDocumentParams {
	file: File;
	toUserId: number;
}

// Web Assistant ID from socket config
export const WEB_ASSISTANT_ID = socketConfig.webAssistantIdentifier;

export class ChatbotService {
	// Get message history with the web assistant
	public static async getMessageList(
		params: GetMessagesParams,
	): Promise<ApiResponse<ChatbotMessageListResponse>> {
		const response = await apiConfig.post("/message/list", {
			toUserId: params.toUserId,
			type: params.type,
			page: params.page || 1,
			size: params.size || 50,
		});
		return response.data;
	}

	// Upload file/document to chat
	public static async uploadDocument(
		data: FormData,
	): Promise<ApiResponse<ChatbotMessage>> {
		const response = await apiConfig.post("/message/fileUpload", data, {
			headers: {
				"Content-Type": "multipart/form-data",
			},
		});
		return response.data;
	}
}

// React Query Hooks
export function useGetChatbotMessages(params: GetMessagesParams) {
	return useQuery({
		queryKey: ["chatbot-messages", params.toUserId, params.page],
		queryFn: () => ChatbotService.getMessageList(params),
		enabled: !!params.toUserId,
		staleTime: 0,
	});
}

export function useUploadDocument() {
	const queryClient = useQueryClient();

	return useMutation({
		mutationFn: (formData: FormData) => ChatbotService.uploadDocument(formData),
		mutationKey: ["upload-chatbot-document"],
		onSuccess: () => {
			queryClient.invalidateQueries({ queryKey: ["chatbot-messages"] });
		},
	});
}
