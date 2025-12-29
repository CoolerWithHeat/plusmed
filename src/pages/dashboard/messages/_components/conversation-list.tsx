import { useTranslation } from "react-i18next";
import { ScrollArea } from "@/components/ui/scroll-area";
import { ConversationItem } from "./conversation-item";

interface Conversation {
  id: string;
  name: string;
  avatar?: string;
  lastMessage: string;
  time: string;
  unreadCount?: number;
  isRead?: boolean;
}

interface ConversationListProps {
  conversations: Conversation[];
  activeId?: string;
  onSelect?: (id: string) => void;
}

export function ConversationList({
  conversations,
  activeId,
  onSelect,
}: ConversationListProps) {
  const { t } = useTranslation();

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
      <ScrollArea className="flex-1 scrollbar-thin">
        <div className="py-2">
          {conversations.map((conversation) => (
            <ConversationItem
              key={conversation.id}
              name={conversation.name}
              avatar={conversation.avatar}
              lastMessage={conversation.lastMessage}
              time={conversation.time}
              unreadCount={conversation.unreadCount}
              isRead={conversation.isRead}
              isActive={activeId === conversation.id}
              onClick={() => onSelect?.(conversation.id)}
            />
          ))}
        </div>
      </ScrollArea>
    </div>
  );
}
