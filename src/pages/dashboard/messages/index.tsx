import { useState } from "react";
import PageWrapper from "@/components/common/page-wrapper";
import { ChatArea } from "./_components/chat-area";
import { ConversationList } from "./_components/conversation-list";

const mockConversations = [
	{
		id: "1",
		name: "Dr. Prem Sharma",
		avatar:
			"https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=150&h=150&fit=crop&crop=face",
		lastMessage: "New messages",
		time: "11.01.2025",
		unreadCount: 2,
		isRead: false,
	},
	{
		id: "2",
		name: "Dr. Prem Sharma",
		avatar:
			"https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=150&h=150&fit=crop&crop=face",
		lastMessage: "You: Okay",
		time: "11.01.2025",
		unreadCount: 0,
		isRead: true,
	},
	{
		id: "3",
		name: "Dr. Prem Sharma",
		avatar:
			"https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=150&h=150&fit=crop&crop=face",
		lastMessage: "You: Okay",
		time: "11.01.2025",
		unreadCount: 0,
		isRead: true,
	},
	{
		id: "4",
		name: "Dr. Prem Sharma",
		avatar:
			"https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=150&h=150&fit=crop&crop=face",
		lastMessage: "Dr. PS: Take care",
		time: "Yesterday",
		unreadCount: 0,
		isRead: true,
	},
];

const mockMessages = [
	{
		id: "1",
		content:
			"Salom, bemor! Sizning yurak sog'lig'ingizni yaxshilash uchun muntazam ravishda tekshiruvlardan o'tishingiz muhimdir.",
		time: "16:49",
		isSent: false,
		isRead: true,
	},
	{
		id: "2",
		content: "Yuragingizni sog'lom saqlash uchun to'g'ri ovqatlaning.",
		time: "16:49",
		isSent: false,
		isRead: true,
	},
	{
		id: "3",
		content: "Okay?",
		time: "16:49",
		isSent: false,
		isRead: true,
	},
	{
		id: "4",
		content: "Tushunarli, rahmat!",
		time: "16:49",
		isSent: true,
		isRead: true,
	},
	{
		id: "5",
		time: "16:49",
		isSent: true,
		isRead: true,
		images: [
			"https://images.unsplash.com/photo-1579684385127-1ef15d508118?w=300&h=200&fit=crop",
			"https://images.unsplash.com/photo-1584515933487-779824d29309?w=300&h=200&fit=crop",
		],
	},
	{
		id: "6",
		time: "16:49",
		isSent: true,
		isRead: true,
		isAudio: true,
		audioDuration: "1:24",
	},
];

export default function MessagesPage() {
	const [activeConversation, setActiveConversation] = useState("1");
	const [messages, setMessages] = useState(mockMessages);

	const handleSendMessage = (content: string) => {
		const newMessage = {
			id: Date.now().toString(),
			content,
			time: new Date().toLocaleTimeString("en-US", {
				hour: "2-digit",
				minute: "2-digit",
				hour12: false,
			}),
			isSent: true,
			isRead: false,
		};
		setMessages([...messages, newMessage]);
	};

	const activeContact = mockConversations.find(
		(c) => c.id === activeConversation,
	);

	return (
		<PageWrapper>
			<div className="flex h-screen w-full overflow-hidden bg-background">
				<div className="w-80 shrink-0 hidden md:block">
					<ConversationList
						conversations={mockConversations}
						activeId={activeConversation}
						onSelect={setActiveConversation}
					/>
				</div>

				{/* Chat Area */}
				<div className="flex-1 min-w-0">
					{activeContact && (
						<ChatArea
							contactName={activeContact.name}
							contactAvatar={activeContact.avatar}
							messages={messages}
							dateSeparator="10 November"
							onSendMessage={handleSendMessage}
						/>
					)}
				</div>
			</div>
		</PageWrapper>
	);
}
