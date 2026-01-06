import { type FormEvent, useMemo, useState } from "react";
import { useTranslation } from "react-i18next";
import { Button } from "@/components/ui/button";
import { useChatbot } from "@/hooks/use-chatbot";
import { WEB_ASSISTANT_ID } from "@/services/_authenticated/chatbot";
import { useAuthStore } from "@/stores/auth-store";
import { ChatBubble, ChatBubbleAvatar, ChatBubbleMessage } from "./chat-buble";
import { ChatInput } from "./chat-input";
import { ChatMessageList } from "./chat-message-list";
import {
  ExpandableChat,
  ExpandableChatBody,
  ExpandableChatFooter,
  ExpandableChatHeader,
} from "./expendable-chat";

const ASSISTANT_AVATAR =
  "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=64&h=64&q=80&crop=faces&fit=crop";

export function ExpandableChatUsage() {
  const { t } = useTranslation();
  const [input, setInput] = useState("");

  const {
    auth: { user, isAuthenticated },
  } = useAuthStore();

  const { messages, isLoading, isSending, isConnected, sendMessage } =
    useChatbot();

  const sortedMessages = useMemo(() => {
    return [...messages].sort(
      (a, b) =>
        new Date(a.createdDate).getTime() - new Date(b.createdDate).getTime()
    );
  }, [messages]);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!input.trim() || isSending) return;

    sendMessage(input);
    setInput("");
  };

  const isUserMessage = (fromUserId: number) => {
    return fromUserId !== WEB_ASSISTANT_ID;
  };

  const getUserAvatar = () => {
    return (
      user?.profileImageUrl ||
      "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=64&h=64&q=80&crop=faces&fit=crop"
    );
  };

  return (
    <ExpandableChat size="sm" position="bottom-right" icon={<ChatBotIcon />}>
      <ExpandableChatHeader className="bg-primary text-white">
        <h1 className="p-2">{t("chatAssistant.title")}</h1>
        {!isConnected && isAuthenticated && (
          <span className="text-xs text-yellow-200 px-2">
            {t("chatAssistant.connecting")}
          </span>
        )}
      </ExpandableChatHeader>
      <ExpandableChatBody>
        <ChatMessageList>
          {isLoading && messages.length === 0 && (
            <div className="flex justify-center items-center h-32">
              <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary" />
            </div>
          )}

          {!isAuthenticated && (
            <div className="flex flex-col items-center justify-center h-32 text-center px-4">
              <p className="text-muted-foreground text-sm">
                {t("chatAssistant.loginRequired")}
              </p>
            </div>
          )}

          {isAuthenticated &&
            sortedMessages.map((message) => (
              <ChatBubble
                key={message.chatId}
                variant={
                  isUserMessage(message.fromUserId) ? "sent" : "received"
                }
              >
                <ChatBubbleAvatar
                  className="h-8 w-8 shrink-0"
                  src={
                    isUserMessage(message.fromUserId)
                      ? getUserAvatar()
                      : ASSISTANT_AVATAR
                  }
                  fallback={isUserMessage(message.fromUserId) ? "US" : "AI"}
                />
                <ChatBubbleMessage
                  variant={
                    isUserMessage(message.fromUserId) ? "sent" : "received"
                  }
                >
                  {message.message}
                </ChatBubbleMessage>
              </ChatBubble>
            ))}

          {isSending && (
            <ChatBubble variant="received">
              <ChatBubbleAvatar
                className="h-8 w-8 shrink-0"
                src={ASSISTANT_AVATAR}
                fallback="AI"
              />
              <ChatBubbleMessage isLoading />
            </ChatBubble>
          )}

          {isAuthenticated && !isLoading && messages.length === 0 && (
            <ChatBubble variant="received">
              <ChatBubbleAvatar
                className="h-8 w-8 shrink-0"
                src={ASSISTANT_AVATAR}
                fallback="AI"
              />
              <ChatBubbleMessage variant="received">
                {t("chatAssistant.greeting")}
              </ChatBubbleMessage>
            </ChatBubble>
          )}
        </ChatMessageList>
      </ExpandableChatBody>

      <ExpandableChatFooter>
        <form onSubmit={handleSubmit}>
          <div className="flex items-center gap-2">
            <ChatInput
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder={t("chatAssistant.placeholder")}
              disabled={!isAuthenticated || !isConnected}
              className=" "
            />

            <Button
              type="submit"
              size="sm"
              disabled={
                !input.length || isSending || !isAuthenticated || !isConnected
              }
              className="ml-auto gap-1.5 h-full !py-2.5 !px-4"
            >
              {t("chatAssistant.send")}
            </Button>
          </div>
        </form>
      </ExpandableChatFooter>
    </ExpandableChat>
  );
}

function ChatBotIcon() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="30"
      height="30"
      viewBox="0 0 40 40"
      fill="none"
    >
      <path
        d="M4.72059 30.4043C4.72059 30.4093 4.72059 30.4187 4.71484 30.4316C4.717 30.423 4.71843 30.4136 4.72059 30.4043Z"
        fill="white"
      />
      <path
        d="M34.3663 31.6865C34.109 31.681 33.855 31.628 33.617 31.5303L29.1811 29.9576L29.1483 29.9444C29.0516 29.904 28.9476 29.8838 28.8428 29.885C28.7462 29.8851 28.6504 29.9026 28.56 29.9365C28.4522 29.9772 27.4811 30.342 26.4624 30.6217C25.91 30.7733 23.9873 31.2678 22.4444 31.2678C18.5006 31.2678 14.8131 29.7522 12.0623 26.9998C10.7185 25.6643 9.65296 24.0754 8.92733 22.3252C8.20171 20.5751 7.83043 18.6983 7.835 16.8037C7.83497 15.8165 7.94131 14.8322 8.15219 13.8678C8.83891 10.6943 10.6577 7.80763 13.2733 5.74278C15.9564 3.63812 19.2687 2.49577 22.6788 2.49903C26.7577 2.49903 30.5584 4.06153 33.3819 6.8881C36.0506 9.56544 37.5131 13.0858 37.5014 16.7998C37.4991 19.5596 36.675 22.2563 35.1342 24.5459L35.1194 24.5678L35.0616 24.6459C35.0483 24.6639 35.035 24.6811 35.0225 24.699L35.0108 24.7201C34.9797 24.773 34.9516 24.8275 34.9264 24.8834L36.1561 29.2537C36.2105 29.434 36.2399 29.6209 36.2436 29.8092C36.2439 30.0558 36.1956 30.3001 36.1013 30.528C36.0071 30.7559 35.8688 30.963 35.6944 31.1374C35.52 31.3118 35.313 31.45 35.0851 31.5443C34.8571 31.6385 34.6129 31.6869 34.3663 31.6865V31.6865Z"
        fill="white"
      />
      <path
        d="M23.4264 33.2343C23.3457 33.0773 23.2321 32.9396 23.0934 32.8304C22.9547 32.7212 22.7941 32.6431 22.6225 32.6015C22.1709 32.482 21.6444 32.5023 21.242 32.4726C17.4431 32.2085 13.8682 30.5781 11.178 27.8828C8.78636 25.5046 7.23206 22.4138 6.74906 19.0757C6.63969 18.3148 6.63969 18.1257 6.63969 18.1257C6.63964 17.8719 6.56229 17.624 6.41792 17.4152C6.27355 17.2063 6.06901 17.0464 5.83152 16.9567C5.59403 16.8669 5.33484 16.8516 5.08844 16.9128C4.84204 16.974 4.62011 17.1088 4.45219 17.2992V17.2992C4.45219 17.2992 3.83656 17.9695 3.54594 18.6421C2.73084 20.5202 2.38324 22.5678 2.53291 24.6096C2.68258 26.6514 3.32507 28.6265 4.40531 30.3656C4.60844 30.7039 4.60844 30.8601 4.56313 31.2117C4.34984 32.314 3.97641 34.2586 3.78187 35.2672C3.71747 35.5942 3.74142 35.9326 3.85128 36.2473C3.96114 36.5621 4.15292 36.8418 4.40688 37.0578L4.44281 37.0883C4.77876 37.3551 5.19505 37.5004 5.62406 37.5008C5.86537 37.501 6.10433 37.4534 6.32719 37.3609L10.5077 35.7476C10.6516 35.6929 10.8106 35.6929 10.9545 35.7476C12.6006 36.3601 14.3139 36.6851 15.9373 36.6851C17.9601 36.687 19.9584 36.2426 21.7897 35.3836C22.2163 35.1836 22.8834 34.9664 23.2741 34.5148C23.4219 34.3397 23.5151 34.125 23.5422 33.8974C23.5693 33.6698 23.529 33.4393 23.4264 33.2343Z"
        fill="white"
      />
    </svg>
  );
}
