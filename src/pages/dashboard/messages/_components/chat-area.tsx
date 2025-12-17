import { Heart } from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";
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
	contactName: string;
	contactAvatar?: string;
	messages: Message[];
	dateSeparator?: string;
	onSendMessage?: (message: string) => void;
}

export function ChatArea({
	contactName,
	contactAvatar,
	messages,
	dateSeparator,
	onSendMessage,
}: ChatAreaProps) {
	const initials = contactName
		.split(" ")
		.map((n) => n[0])
		.join("")
		.slice(0, 2);

	return (
		<div className="flex flex-col h-full bg-background">
			{/* Header */}
			<div className="flex items-center gap-3 p-4 bg-card border-b border-border shadow-soft">
				<Avatar className="h-10 w-10 ring-2 ring-background">
					<AvatarImage src={contactAvatar} alt={contactName} />
					<AvatarFallback className="bg-primary/10 text-primary font-medium">
						{initials}
					</AvatarFallback>
				</Avatar>
				<div className="flex-1">
					<h2 className="font-semibold text-foreground">{contactName}</h2>
				</div>
			</div>

			{/* Messages */}
			<ScrollArea className="flex-1 scrollbar-thin">
				<div className="p-4 space-y-4">
					{/* Date Separator */}
					{dateSeparator && (
						<div className="flex justify-center">
							<span className="px-3 py-1 text-xs text-muted-foreground bg-muted rounded-full">
								{dateSeparator}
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

			{/* Floating Action Button */}
			<div className="relative">
				<Button
					size="icon"
					className="absolute -top-16 right-4 h-12 w-12 rounded-full bg-primary hover:bg-primary/90 text-primary-foreground shadow-lg animate-pulse-soft"
				>
					<Heart className="h-5 w-5 fill-current" />
				</Button>
			</div>

			{/* Input */}
			<ChatInput onSendMessage={onSendMessage} />
		</div>
	);
}
