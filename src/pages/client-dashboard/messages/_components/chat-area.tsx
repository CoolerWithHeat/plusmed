import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { ScrollArea } from "@/components/ui/scroll-area";
import type { ConversationItem } from "../../../../types/_authenticated/messenger/chat";
import { formatDateLocal } from "../../../../utils/date-format";
import { ChatInput } from "./chat-input";
import { MessageBubble } from "./chat-message-buble";

interface Message {
	id: string;
	content?: string;
	time: string;
	isSent: boolean;
	isRead?: boolean;
	images?: string[];
	isAudio?: boolean;
	audioDuration?: string;
}

interface ChatAreaProps {
	conversationItem: ConversationItem;
	messages: Message[];
	onSendMessage?: (message: string) => void;
}

export function ChatArea({
	conversationItem,
	messages,
	onSendMessage,
}: ChatAreaProps) {
	const initials = conversationItem.name
		.split(" ")
		.map((n) => n[0])
		.join("")
		.slice(0, 2);

	return (
		<div className="flex flex-col h-full bg-background">
			{/* Header */}
			<div className="flex items-center gap-3 p-4 bg-card border-b border-border  shrink-0">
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

					{/* Messages */}
					{messages.map((message) => (
						<MessageBubble
							key={message.id}
							content={message.content}
							time={message.time}
							isSent={message.isSent}
							isRead={message.isRead}
							images={message.images}
							isAudio={message.isAudio}
							audioDuration={message.audioDuration}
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
