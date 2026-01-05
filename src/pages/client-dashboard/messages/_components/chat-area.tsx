import { PanelLeftOpen, PanelRightOpen } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { ScrollArea } from "@/components/ui/scroll-area";
import { useConfirm } from "../../../../contexts/confirm-modal/confirm-provider";
import { MessengerDBService } from "../../../../db/db-instance";
import { ChatActionsEnum } from "../../../../enums/chat-enum";
import { useStompSocket } from "../../../../hooks/socket/use-general-socket";
import type { ConversationItem } from "../../../../types/_authenticated/messenger/chat";
import type { MessageType } from "../../../../types/_authenticated/messenger/message";
import { formatDateLocal } from "../../../../utils/date-format";
import { hasCachedChat } from "../_hooks/use-get-selected-chat-messages";
import { ChatActions } from "./chat-actions";
import { ChatInput } from "./chat-input";
import { MessageBubble } from "./chat-message-buble";

interface ChatAreaProps {
	conversationItem: ConversationItem;
	messages: MessageType[];
	onSendMessage?: (message: string) => void;
	isOpenChatList: boolean;
	setOpenChatList: () => void;
}

export function ChatArea({
	conversationItem,
	messages,
	onSendMessage,
	isOpenChatList,
	setOpenChatList,
}: ChatAreaProps) {
	const { client } = useStompSocket();
	const { updateChat } = new MessengerDBService();
	const confirm = useConfirm();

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

	function onReply(_chatId: number) {}

	function onDelete(chatId: number, toUserId: number) {
		confirm({
			title: "Delete Message",
			body: "Are you sure you want to delete this message?",
			actionButton: "Delete",
			cancelButton: "Cancel",
		}).then(async () => {
			if (!client?.connected) return;

			const cachedData = await hasCachedChat(chatId);
			if (cachedData?.messages) {
				const messages = cachedData.messages.filter(
					// @ts-expect-error
					(item) => item.chatId !== chatId,
				);
				const newData = { ...cachedData, messages };
				await updateChat(cachedData.id, newData);
			}

			const deleteMessage = JSON.stringify({
				id: chatId,
				chatStatus: ChatActionsEnum.DELETED,
			});

			client.publish({
				destination: "/addOrReadMessage",
				body: deleteMessage,
			});

			const messageContent = JSON.stringify({
				toUserId: toUserId,
				page: 1,
				size: 30,
			});

			client?.publish({
				destination: "/message/list",
				body: messageContent,
			});

			toast.error("Message deleted");
		});
	}

	function onEdit(_message: MessageType) {}

	return (
		<div className="flex flex-col h-full bg-background">
			{/* Header */}
			<div className="flex items-center gap-3 p-4 bg-card border-b border-border shrink-0">
				<Button
					role="button"
					className="block md:hidden p-2"
					variant={"ghost"}
					onClick={() => setOpenChatList()}
				>
					{isOpenChatList ? (
						<PanelLeftOpen size={20} className="text-foreground" />
					) : (
						<PanelRightOpen size={20} className="text-foreground" />
					)}
				</Button>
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
				<ChatActions />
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
							isRead={message.status === "READ"}
							images={message.documentUrl ? [message.documentUrl] : []}
							messageType={message.messageType}
							onDelete={onDelete}
							onReply={onReply}
							id={message?.chatId}
							onEdit={onEdit}
							fromUserId={message.fromUserId}
							toUserId={message.toUserId}
							message={message}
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
