import { useState } from "react";
import { useTranslation } from "react-i18next";
import { Tabs, TabsList, TabsTrigger } from "../../../../components";
import type { ConversationItem as ConversationItemType } from "../../../../types/_authenticated/messenger/chat";
import { ConversationItem } from "./conversation-item";

interface ConversationListProps {
	conversations: ConversationItemType[];
	activeId?: string | null;
	onSelect?: (id: string) => void;
}

type TabValue = "all" | "unread";

export function ConversationList({
	conversations,
	activeId,
	onSelect,
}: ConversationListProps) {
	const { t } = useTranslation();
	const [activeTab, setActiveTab] = useState<TabValue>("all");

	// Function to determine if a conversation has unread messages
	const hasUnreadMessages = (conversation: ConversationItemType): boolean => {
		return conversation.count > 0;
	};

	// Filter conversations based on active tab
	const filteredConversations = conversations.filter((conversation) => {
		if (activeTab === "all") return true;
		if (activeTab === "unread") return hasUnreadMessages(conversation);
		return true;
	});

	// Sort conversations: unread first, then by time
	const sortedConversations = [...filteredConversations].sort((a, b) => {
		// First sort by unread status
		const aHasUnread = hasUnreadMessages(a);
		const bHasUnread = hasUnreadMessages(b);

		if (aHasUnread && !bHasUnread) return -1;
		if (!aHasUnread && bHasUnread) return 1;

		// If same unread status, sort by most recent conversation
		const aTime = new Date(a.lastConversationTime).getTime();
		const bTime = new Date(b.lastConversationTime).getTime();

		return bTime - aTime; // Most recent first
	});

	// Count unread conversations
	const unreadCount = conversations.filter(hasUnreadMessages).length;

	// Get active conversations count
	const activeConversationsCount = filteredConversations.length;

	if (!conversations?.length) {
		return (
			<div className="flex-1 flex items-center justify-center h-full">
				<div className="p-4 text-center text-muted-foreground">
					{t("dashboard.messages.no_conversations")}
				</div>
			</div>
		);
	}

	const handleTabChange = (value: TabValue) => {
		setActiveTab(value);
	};

	return (
		<div className="flex flex-col h-full bg-card border-r border-border rounded-md">
			<div className="relative">
				<div className="p-4 pt-5">
					<div className="flex items-center justify-between">
						<h1 className="text-xl font-bold text-foreground">
							{t("dashboard.messages.conversations")}
						</h1>
					</div>
				</div>

				<div className="px-4">
					<Tabs
						value={activeTab}
						onValueChange={(value) => handleTabChange(value as TabValue)}
					>
						<TabsList className="w-full">
							<TabsTrigger value="all" className="flex-1">
								{t("All messages")}
								{activeTab === "all" && activeConversationsCount > 0 && (
									<span className="ml-2 text-xs text-muted-foreground">
										({activeConversationsCount})
									</span>
								)}
							</TabsTrigger>
							<TabsTrigger value="unread" className="flex-1 relative">
								{t("Unread")}
								{unreadCount > 0 && (
									<span className="ml-2 text-xs">({unreadCount})</span>
								)}
							</TabsTrigger>
						</TabsList>
					</Tabs>
				</div>

				{filteredConversations.length === 0 && (
					<div className="px-4 py-4">
						<div className="text-center py-8 text-muted-foreground">
							{activeTab === "unread" ? (
								<p>{t("dashboard.messages.no_unread_messages")}</p>
							) : (
								<p>{t("dashboard.messages.no_conversations")}</p>
							)}
						</div>
					</div>
				)}
			</div>

			<div className="flex-1">
				<div className="py-2">
					{sortedConversations.map((conversation) => (
						<ConversationItem
							key={conversation?.id}
							name={conversation?.name as string}
							avatar={conversation?.imageUrl as string}
							lastMessage={conversation?.lastText as string}
							time={conversation?.lastConversationTime as string}
							unreadCount={conversation?.count}
							isActive={activeId === String(conversation.id)}
							onClick={() => onSelect?.(String(conversation.id))}
							isOnline={conversation?.isOnline ?? false}
							lastSeen={
								conversation?.lastSeen ? new Date(conversation.lastSeen) : undefined
							}
							isPinned={false}
							isMuted={false}
							typing={false}
						/>
					))}
				</div>
			</div>
		</div>
	);
}
