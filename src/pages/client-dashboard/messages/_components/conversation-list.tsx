import { PanelLeftOpen, PanelRightOpen } from "lucide-react";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import { Button, Tabs, TabsList, TabsTrigger } from "@/components";
import { useAuthStore } from "../../../../stores/auth-store";
import type { ConversationItem as ConversationItemType } from "../../../../types/_authenticated/messenger/chat";
import { ConversationItem } from "./conversation-item";

interface ConversationListProps {
  conversations: ConversationItemType[];
  activeId?: string | null;
  onSelect?: (conversation: ConversationItemType) => void;
  isOpenChatList: boolean;
  setOpenChatList: () => void;
}

type TabValue = "all" | "unread";

export function ConversationList({
  conversations,
  activeId,
  onSelect,
  isOpenChatList,
  setOpenChatList,
}: ConversationListProps) {
  const { t } = useTranslation();
  const {
    auth: { user },
  } = useAuthStore();

  const [activeTab, setActiveTab] = useState<TabValue>("all");

  // Filter out conversations where user.id equals conversation.id
  const filteredByUser = conversations.filter((conversation) => {
    // If user or user.id doesn't exist, keep the conversation
    if (!user || !user.id) return true;

    // Remove conversation if user.id matches conversation.id
    // Assuming conversation.id is a number, convert user.id to number if needed
    const userIdNum = Number(user.id);
    const conversationIdNum = Number(conversation.id);

    return userIdNum !== conversationIdNum;
  });

  const hasUnreadMessages = (conversation: ConversationItemType): boolean => {
    return conversation.count > 0;
  };

  // Apply tab filtering on top of user filtering
  const tabFilteredConversations = filteredByUser.filter((conversation) => {
    if (activeTab === "all") return true;
    if (activeTab === "unread") return hasUnreadMessages(conversation);
    return true;
  });

  // Sort conversations
  const sortedConversations = [...tabFilteredConversations].sort((a, b) => {
    const aHasUnread = hasUnreadMessages(a);
    const bHasUnread = hasUnreadMessages(b);

    if (aHasUnread && !bHasUnread) return -1;
    if (!aHasUnread && bHasUnread) return 1;

    const aTime = new Date(a.lastConversationTime).getTime();
    const bTime = new Date(b.lastConversationTime).getTime();

    return bTime - aTime;
  });

  // Count unread conversations (from filteredByUser)
  const unreadCount = filteredByUser.filter(hasUnreadMessages).length;

  // Get active conversations count
  const activeConversationsCount = tabFilteredConversations.length;

  // Check if there are any conversations after filtering by user
  if (!filteredByUser.length) {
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
    <div className="relative flex flex-col h-full bg-card border-r border-border ">
      <div className={"relative block"}>
        <div className="p-4 pt-5">
          <div className="flex items-center justify-between">
            <h1 className="text-xl font-bold text-foreground">
              {t("dashboard.messages.conversations")}
            </h1>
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
          </div>
        </div>

        <div className="px-4">
          <Tabs
            value={activeTab}
            onValueChange={(value) => handleTabChange(value as TabValue)}
          >
            <TabsList className="w-full">
              <TabsTrigger value="all" className="flex-1">
                {t("dashboard.messages.all")}
                {activeTab === "all" && activeConversationsCount > 0 && (
                  <span className="ml-2 text-xs text-muted-foreground">
                    ({activeConversationsCount})
                  </span>
                )}
              </TabsTrigger>
              <TabsTrigger value="unread" className="flex-1 relative">
                {t("dashboard.messages.unread")}
                {unreadCount > 0 && (
                  <span className="ml-2 text-xs">({unreadCount})</span>
                )}
              </TabsTrigger>
            </TabsList>
          </Tabs>
        </div>

        {tabFilteredConversations.length === 0 && (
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
              onClick={() => onSelect?.(conversation)}
              isOnline={conversation?.isOnline ?? false}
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
