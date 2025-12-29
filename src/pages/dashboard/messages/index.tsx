import PageWrapper from "@/components/common/page-wrapper";
import { MessagesService } from "@/services/_authenticated/messages";
import { useEffect, useRef, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { ChatArea } from "./_components/chat-area";
import { ConversationList } from "./_components/conversation-list";
import { ChatVisibility } from "@/enums/chat-enum";
import { useSocket } from "@/config/socket";
import { useStompSocket } from "@/hooks/socket/use-general-socket";
import { useAuthStore } from "@/stores/auth-store";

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


const { useGetMessages, useGetChatList } = new MessagesService()

export default function MessagesPage() {
  const loadMoreRef = useRef<HTMLDivElement | null>(null);
  const [searchParams] = useSearchParams();
  const doctorId = searchParams.get("doctorId");

  const { mutateAsync, data } = useGetMessages();
  console.log(data);

  const [activeConversation, setActiveConversation] = useState("1");
  const [messages, setMessages] = useState(mockMessages);

  useEffect(() => {
    const fetchMessages = async () => {
      try {
        const fetchedMessages = await mutateAsync({
          toUserId: doctorId as string,
          type: ChatVisibility.PRIVATE,
          size: 50,
          page: 0
        });
        console.log("Fetched Messages:", fetchedMessages);
      } catch (error) {
        console.error("Error fetching messages:", error);
      }
    }
    fetchMessages();
  }, [doctorId, mutateAsync]);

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
    (c) => c.id === activeConversation
  );

  const {
    data: chatList,
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage,
  } = useGetChatList({
    page: 1,
    size: 12
  })
  console.log(chatList?.pages[0]);

  useEffect(() => {
    if (!loadMoreRef.current) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const first = entries[0];
        console.log(hasNextPage);
        if (first.isIntersecting && hasNextPage && !isFetchingNextPage) {
          fetchNextPage();
        }
      },
      {
        root: null,
        rootMargin: "50px",
        threshold: 0,
      },
    );

    observer.observe(loadMoreRef.current);

    return () => {
      observer.disconnect();
    };
  }, [fetchNextPage, hasNextPage, isFetchingNextPage]);

  return (
    <PageWrapper className="flex w-full h-[calc(100vh-6rem)] overflow-hidden bg-background rounded-lg">
      <div className="w-80 shrink-0 hidden md:block h-full">
        {
          chatList?.pages && chatList.pages.length > 0 ? (
            <>
              <ConversationList
                conversations={chatList?.pages?.[0]?.data?.object}
                activeId={activeConversation}
                onSelect={setActiveConversation}
              />
              <div
                ref={loadMoreRef}
                className="w-full h-10"
              />
            </>
          ) : null
        }
      </div>

      <div className="flex-1 min-w-0 h-full">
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
    </PageWrapper>
  );
}
