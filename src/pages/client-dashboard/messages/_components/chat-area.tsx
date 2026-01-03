import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { ScrollArea } from "@/components/ui/scroll-area";
import type { ConversationItem } from "../../../../types/_authenticated/messenger/chat";
import type { MessageType } from "../../../../types/_authenticated/messenger/message";
import { formatDateLocal } from "../../../../utils/date-format";
import { ChatInput } from "./chat-input";
import { MessageBubble } from "./chat-message-buble";
import { Refiner } from "./refiner";

interface ChatAreaProps {
	conversationItem: ConversationItem;
	messages: MessageType[];
	onSendMessage?: (message: string) => void;
	currentUserId?: number;
}

export function ChatArea({
	conversationItem,
	messages,
	onSendMessage,
	currentUserId,
}: ChatAreaProps) {
	const initials =
		conversationItem.name
			?.split(" ")
			.map((n) => n[0])
			.join("")
			.slice(0, 2) || "??";

	// Helper function to format time
	const formatMessageTime = (dateString: string) => {
		try {
			const date = new Date(dateString);
			return date.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
		} catch {
			return dateString;
		}
	};

	// Helper to check if message is sent by current user
	const isSentByCurrentUser = (message: any) => {
		return message.fromUserId === currentUserId;
	};

	function onReply() { }

	function onDelete() { }

	return (
		<div className="flex flex-col h-full bg-background">
			{/* Header */}
			<div className="flex items-center gap-3 p-4 bg-card border-b border-border shrink-0">
				<Avatar className="h-12 w-12 shrink-0 shadow-soft border border-border">
					<AvatarImage
						src={conversationItem?.imageUrl as string}
						alt={conversationItem.name}
					/>
					<AvatarFallback className="font-medium bg-muted">
						{initials}
					</AvatarFallback>
				</Avatar>
				<div className="flex-1">
					<h2 className="font-semibold text-foreground">{conversationItem.name}</h2>
					{conversationItem?.status && (
						<span className="text-xs text-muted-foreground">
							{conversationItem.status}
						</span>
					)}
				</div>
				<Refiner />
			</div>

			{/* Messages - Scrollable Area */}
			<ScrollArea className="flex-1 overflow-y-auto">
				<div className="p-4 space-y-4">
					{/* Date Separator */}
					{conversationItem?.lastConversationTime && (
						<div className="flex justify-center">
							<span className="px-3 py-1 text-xs text-muted-foreground bg-muted rounded-full">
								{formatDateLocal(conversationItem?.lastConversationTime)}
							</span>
						</div>
					)}

					{messages?.map((message) => (
						<MessageBubble
							key={message.chatId}
							content={message.message}
							time={formatMessageTime(message.createdDate)}
							isSent={isSentByCurrentUser(message)}
							isRead={message.status === "READ"}
							images={message.documentUrl ? [message.documentUrl] : []}
							fromUser={message.fromFullName}
							toUser={message.toFullName}
							messageType={message.messageType}
							onDelete={onDelete}
							onReply={onReply}
						/>
					))}
				</div>
			</ScrollArea>

			{/* Input Area */}
			<div className="shrink-0">
				<ChatInput onSendMessage={onSendMessage} />
			</div>
		</div>
	);
}
