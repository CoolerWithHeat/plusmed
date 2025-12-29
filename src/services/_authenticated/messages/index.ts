import { apiConfig } from "@/services/axios";
import type { ChatMessage } from "@/types/_authentificated/chat";
import type { ChatForPayEnum, ChatVisibility } from "@/enums/chat-enum";
import { useMutation } from "@tanstack/react-query";

interface IMessageResponse {
	toUserId: string;
	type: ChatVisibility;
	page?: number;
	size: number;
}

interface IPayForChat{
    doctorId: string;
    cardId: string;
    amount: number;
    type: ChatForPayEnum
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

    public static async payForChat(params: IPayForChat): Promise<void> {
        const response = await apiConfig.post("/message/pay", params);
        return response.data;
    }

    public usePayForChat() {
        return useMutation({
            mutationFn: (params: IPayForChat) =>
                MessagesService.payForChat(params),
            mutationKey: ["pay-for-chat"],
        });
    }
}
