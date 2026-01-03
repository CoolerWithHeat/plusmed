import type { ChatVisibility } from "@/enums/chat-enum";
import type { MessageType } from "./messenger/message";

export interface ChatMessage extends MessageType {
	id: string;
	timestamp: string;
	visibility: ChatVisibility;
}
