import { useTranslation } from "react-i18next";
import { ScrollArea } from "@/components/ui/scroll-area";
import { ConversationItem } from "./conversation-item";

export interface IChat {
  id: number;
  name?: string;
  age?: number;
  roleName?: "PATIENT" | "DOCTOR" | string;

  type?: "PRIVATE" | "GROUP" | string;

  count?: number; // unread messages
  lastText?: string;
  lastConversationTime?: string; // ISO date

  isChatActive?: boolean;
  isEnoughMoney?: boolean;
  isOnline?: boolean | null;

  lastSeen?: string | null;
  imageUrl?: string | null;
  speciality?: string | null;
  fee?: number | null;
  status?: string | null;
}


interface ConversationListProps {
  conversations: IChat[];
  activeId?: string;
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
      <ScrollArea className="flex-1 scrollbar-thin">
        <div className="py-2">
          {conversations.map((conversation) => (
            <ConversationItem
              key={conversation?.id}
              name={conversation?.name as string}
              avatar={conversation?.imageUrl as string}
              lastMessage={conversation?.lastText as string}
              time={conversation.lastConversationTime as string}
              unreadCount={0}
              isRead={true}
              isActive={activeId === String(conversation.id)}
              onClick={() => onSelect?.(String(conversation.id))}
            />
          ))}
        </div>
      </ScrollArea>
    </div>
  );
}
