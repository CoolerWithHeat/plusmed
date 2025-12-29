import type { ChatVisibility } from "@/enums/chat-enum";

export interface ChatMessage {
    id: string;
    fromUserId: string;
    toUserId: string;
    content: string;
    timestamp: string;
    visibility: ChatVisibility;
}