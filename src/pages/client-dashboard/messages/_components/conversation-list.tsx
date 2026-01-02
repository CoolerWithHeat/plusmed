import { useTranslation } from "react-i18next";
import type { ConversationItem as ConversationItemType } from "../../../../types/_authenticated/messenger/chat";
import { ConversationItem } from "./conversation-item";

interface ConversationListProps {
	conversations: ConversationItemType[];
	activeId?: string | null;
	onSelect?: (id: string) => void;
}

export function ConversationList({
	conversations,
	activeId,
	onSelect,
}: ConversationListProps) {
	const { t } = useTranslation();

	if (!conversations?.length) {
		return (
			<div className="flex-1 flex items-center justify-center h-full">
				<div className="p-4 text-center text-muted-foreground">
					{t("dashboard.messages.no_conversations")}
				</div>
			</div>
		);
	}

	return (
		<div className="flex flex-col h-full bg-card border-r border-border rounded-md">
			<div className="relative">
				<div className="p-4 pt-5">
					<h1 className="text-xl font-bold text-foreground">
						{t("dashboard.messages.conversations")}
					</h1>
				</div>
			</div>

			{/* Conversation List */}
			<div className="flex-1">
				<div className="py-2">
					{conversations.map((conversation) => (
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
