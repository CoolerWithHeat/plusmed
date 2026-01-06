import { Button } from "@/components";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { ScrollArea } from "@/components/ui/scroll-area";
import { useStompSocket } from "@/hooks/socket/use-general-socket";
import { MessagesService } from "@/services/_authenticated/messages";
import { useMessengerStore } from "@/stores/messenger-store";
import type { MessageType } from "@/types/_authenticated/messenger/message";
import { PanelLeftOpen, PanelRightOpen } from "lucide-react";
import { useCallback, useEffect, useRef } from "react";
import { useSearchParams } from "react-router-dom";
import { toast } from "sonner";
import { useConfirm } from "../../../../contexts/confirm-modal/confirm-provider";
import { MessengerDBService } from "../../../../db/db-instance";
import { ChatActionsEnum, ChatVisibility } from "../../../../enums/chat-enum";
import type { ConversationItem } from "../../../../types/_authenticated/messenger/chat";
import { formatDateLocal } from "../../../../utils/date-format";
import useGetSelectedChatMessages, { hasCachedChat } from "../_hooks/use-get-selected-chat-messages";
import { ChatActions } from "./chat-actions";
import { ChatInput } from "./chat-input";
import { MessageBubble } from "./chat-message-buble";

interface ChatAreaProps {
	conversationItem: ConversationItem;
	isOpenChatList: boolean;
	setOpenChatList: () => void;
}

const { useGetMessages } = new MessagesService();

export function ChatArea({
	conversationItem,
	isOpenChatList,
	setOpenChatList,
}: ChatAreaProps) {
	const { updateChat } = new MessengerDBService();
	const confirm = useConfirm();
	const { client, connected } = useStompSocket();

	const bottomRef = useRef<HTMLDivElement | null>(null);

	const [searchParams] = useSearchParams();
	const doctorId = searchParams.get("doctorId");


	const { data: messages, isSuccess } = useGetMessages({
		toUserId: doctorId as string,
		type: ChatVisibility.PRIVATE,
		size: 50,
		page: 0,
	});

	const { messageList } = useGetSelectedChatMessages({ selectedChat: conversationItem })
	console.log(messageList, conversationItem);

	const {
		setMessages,
		messages: messagesData,
		removeMessage,
	} = useMessengerStore();
	console.log(messagesData, messageList);

	useEffect(() => {
		if (messageList.length) {
			setMessages(messageList as MessageType[]);
			console.log(messages, "--- by socket");
			return
		}
		setMessages(messages?.data?.object as MessageType[]);
		console.log(messages, "--- by query");
		return
	}, [conversationItem, messages, messageList]);

	useEffect(() => {
		if (!client?.connected) return;
		const messageSubsscriptions = client?.subscribe(`/topic/message/list/${doctorId}/${conversationItem.id}`, (messages) => {
			const chatMessages = JSON.parse(messages.body);
			setMessages(chatMessages.objet)
		})

		return messageSubsscriptions?.unsubscribe()
	}, [doctorId])

	const initials =
		conversationItem.name
			?.split(" ")
			.map((n) => n[0])
			.join("")
			.slice(0, 2) || "??";

	// Helper function to format time
	const formatMessageTime = useCallback((dateString: string) => {
		try {
			const date = new Date(dateString);
			return date.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
		} catch {
			return dateString;
		}
	}, []);

	function onReply(_chatId: number) { }

	const onDelete = useCallback((chatId: number, toUserId: number) => {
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

			client?.publish({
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

			removeMessage(chatId);
			toast.error("Message deleted");
		});
	}, []);

	const onSendMessage = (message: string) => {
		if (!message.trim()) return;
		console.log(connected);
		if (!connected) return;

		const payload = {
			toUserId: conversationItem.id,
			message,
			chatStatus: "SENT",
			type: conversationItem.type,
			replyId: null,
		};

		client?.publish({
			destination: "/addOrReadMessage",
			body: JSON.stringify(payload),
		});

		client?.publish({
			destination: "/chat/list",
			body: JSON.stringify({ page: 1, size: 30 }),
		});

		client?.subscribe("/topic/chat/list", (msg) => {
			const data = JSON.parse(msg.body);
			console.log("CHAT LIST:", data);
		});
	};


	useEffect(() => {
		console.log(isSuccess);

		if (!bottomRef.current) return;
		console.log(bottomRef.current?.scrollHeight);

		bottomRef.current.scroll({
			top: bottomRef.current.scrollHeight + 100,
			behavior: "smooth"
		})
	}, [messagesData]);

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
				<ChatActions conversationItem={conversationItem} />
			</div>

			<div className="flex-1 overflow-y-auto" ref={bottomRef}>
				<div className="h-full mb-5">
					{conversationItem?.lastConversationTime && (
						<div className="flex justify-center">
							<span className="px-3 py-1 text-xs text-muted-foreground bg-muted rounded-full">
								{formatDateLocal(conversationItem?.lastConversationTime)}
							</span>
						</div>
					)}
					<div className="space-y-3 pb-5">
						{messagesData?.map((message) => (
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
								fromUserId={message.fromUserId}
								toUserId={message.toUserId}
								message={message}
							/>
						))}
					</div>
				</div>
			</div>

			{/* Input Area */}
			<div className="shrink-0">
				<ChatInput onSendMessage={onSendMessage} />
			</div>
		</div>
	);
}
