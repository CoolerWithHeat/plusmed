/** @format */

import { useState, useMemo, useRef, useEffect } from "react";
import { Search, Send, ArrowLeft, MoreVertical } from "lucide-react";
import { useQueryParamUtils } from "@/hooks/use-query-param-utils";

type Message = {
  id: number;
  text: string;
  sender: "user" | "other";
  timestamp: Date;
};

type Chat = {
  id: number;
  name: string;
  lastMessage: string;
  unread: number;
  hasImage: boolean;
  messages: Message[];
};

const initialChats: Chat[] = [
  {
    id: 1,
    name: "user2246531",
    lastMessage: "Что вас беспокоит?",
    unread: 2,
    hasImage: false,
    messages: [
      {
        id: 1,
        text: "salom",
        sender: "other",
        timestamp: new Date(Date.now() - 3600000),
      },
      {
        id: 2,
        text: "Что вас беспокоит?",
        sender: "user",
        timestamp: new Date(Date.now() - 1800000),
      },
    ],
  },
  {
    id: 2,
    name: "azamatov dilovar",
    lastMessage: "Угри:Угри",
    unread: 1,
    hasImage: false,
    messages: [
      {
        id: 1,
        text: "Salom, doktor",
        sender: "other",
        timestamp: new Date(Date.now() - 7200000),
      },
      {
        id: 2,
        text: "Угри:Угри",
        sender: "user",
        timestamp: new Date(Date.now() - 3600000),
      },
    ],
  },
  {
    id: 3,
    name: "Mahliyo",
    lastMessage: "inn",
    unread: 0,
    hasImage: false,
    messages: [
      {
        id: 1,
        text: "inn",
        sender: "other",
        timestamp: new Date(Date.now() - 86400000),
      },
    ],
  },
  {
    id: 4,
    name: "Abdug'ani Egilukov",
    lastMessage: "Hizmat pulimi",
    unread: 0,
    hasImage: false,
    messages: [
      {
        id: 1,
        text: "Assalomu alaykum",
        sender: "other",
        timestamp: new Date(Date.now() - 172800000),
      },
      {
        id: 2,
        text: "Hizmat pulimi",
        sender: "other",
        timestamp: new Date(Date.now() - 172700000),
      },
    ],
  },
  {
    id: 5,
    name: "doston",
    lastMessage: "Sizni nima bezovta qiladi?",
    unread: 0,
    hasImage: false,
    messages: [
      {
        id: 1,
        text: "salom doktor",
        sender: "other",
        timestamp: new Date(Date.now() - 259200000),
      },
      {
        id: 2,
        text: "Sizni nima bezovta qiladi?",
        sender: "user",
        timestamp: new Date(Date.now() - 259100000),
      },
    ],
  },
  {
    id: 6,
    name: "Ravshan",
    lastMessage: ":Prastata",
    unread: 1,
    hasImage: false,
    messages: [
      {
        id: 1,
        text: ":Prastata",
        sender: "other",
        timestamp: new Date(Date.now() - 345600000),
      },
    ],
  },
  {
    id: 7,
    name: "Нодира",
    lastMessage: "Детские болезни:",
    unread: 0,
    hasImage: true,
    messages: [
      {
        id: 1,
        text: "Детские болезни:",
        sender: "other",
        timestamp: new Date(Date.now() - 432000000),
      },
    ],
  },
  {
    id: 8,
    name: "Hayitboboyev Diyorbek",
    lastMessage: "Sizni nima bezovta qiladi?",
    unread: 0,
    hasImage: false,
    messages: [
      {
        id: 1,
        text: "Salom",
        sender: "other",
        timestamp: new Date(Date.now() - 518400000),
      },
      {
        id: 2,
        text: "Sizni nima bezovta qiladi?",
        sender: "user",
        timestamp: new Date(Date.now() - 518300000),
      },
    ],
  },
  {
    id: 9,
    name: "Бочарова Мафтуна",
    lastMessage:
      "Йу́гон ичакда эрозия бор екан70см жойда ичим 5-6кунда зорга келади...",
    unread: 2,
    hasImage: false,
    messages: [
      {
        id: 1,
        text: "Йу́гон ичакда эрозия бор екан70см жойда ичим 5-6кунда зорга келади...",
        sender: "other",
        timestamp: new Date(Date.now() - 604800000),
      },
    ],
  },
  {
    id: 10,
    name: "Abbos",
    lastMessage: "Sizni nima bezovta qiladi?",
    unread: 0,
    hasImage: false,
    messages: [
      {
        id: 1,
        text: "Sizni nima bezovta qiladi?",
        sender: "user",
        timestamp: new Date(Date.now() - 691200000),
      },
    ],
  },
  {
    id: 11,
    name: "Diyorbek Norimov",
    lastMessage: "call",
    unread: 4,
    hasImage: false,
    messages: [
      {
        id: 1,
        text: "call",
        sender: "other",
        timestamp: new Date(Date.now() - 777600000),
      },
    ],
  },
  {
    id: 12,
    name: "user2989887",
    lastMessage: "Sizni nima bezovta qiladi?",
    unread: 0,
    hasImage: false,
    messages: [
      {
        id: 1,
        text: "Sizni nima bezovta qiladi?",
        sender: "user",
        timestamp: new Date(Date.now() - 864000000),
      },
    ],
  },
  {
    id: 13,
    name: "user7568770",
    lastMessage: "Sizni nima bezovta qiladi?",
    unread: 0,
    hasImage: false,
    messages: [
      {
        id: 1,
        text: "Sizni nima bezovta qiladi?",
        sender: "user",
        timestamp: new Date(Date.now() - 950400000),
      },
    ],
  },
  {
    id: 14,
    name: "карабаева малика",
    lastMessage: "Что вас беспокоит?",
    unread: 0,
    hasImage: false,
    messages: [
      {
        id: 1,
        text: "Что вас беспокоит?",
        sender: "user",
        timestamp: new Date(Date.now() - 1036800000),
      },
    ],
  },
  {
    id: 15,
    name: "амонкулов Махмуд",
    lastMessage: "Что вас беспокоит?",
    unread: 0,
    hasImage: false,
    messages: [
      {
        id: 1,
        text: "Что вас беспокоит?",
        sender: "user",
        timestamp: new Date(Date.now() - 1123200000),
      },
    ],
  },
];

const ChatList = () => {
  const { queryParams, addQueryParams } = useQueryParamUtils();

  const [chats, setChats] = useState<Chat[]>(initialChats);
  const [activeTab, setActiveTab] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [messageInput, setMessageInput] = useState("");
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const activeChatId = queryParams.id ? Number(queryParams.id) : null;

  const activeChat = useMemo(
    () => chats.find((chat) => chat.id === activeChatId),
    [chats, activeChatId]
  );

  const filteredChats = useMemo(() => {
    let list = chats;
    const query = searchQuery.toLowerCase().trim();

    if (activeTab === "unread") {
      list = list.filter((chat) => chat.unread > 0);
    }

    if (query) {
      list = list.filter((chat) => chat.name.toLowerCase().includes(query));
    }

    return list;
  }, [chats, activeTab, searchQuery]);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [activeChat?.messages]);

  const handleChatSelect = (chatId: number) => {
    addQueryParams({ id: chatId });

    setChats((prev) =>
      prev.map((chat) => (chat.id === chatId ? { ...chat, unread: 0 } : chat))
    );
  };

  const handleCloseChat = () => {
    addQueryParams({ id: undefined });
  };

  const handleSendMessage = () => {
    if (!messageInput.trim() || !activeChatId) return;

    const newMessage: Message = {
      id: Date.now(),
      text: messageInput,
      sender: "user",
      timestamp: new Date(),
    };

    setChats((prev) =>
      prev.map((chat) => {
        if (chat.id === activeChatId) {
          return {
            ...chat,
            messages: [...chat.messages, newMessage],
            lastMessage: messageInput,
          };
        }
        return chat;
      })
    );

    setMessageInput("");
  };

  const formatTime = (date: Date) => {
    return date.toLocaleTimeString("en-US", {
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  const ChatListItem = ({ chat }: { chat: Chat }) => {
    const isActive = chat.id === activeChatId;

    return (
      <div
        onClick={() => handleChatSelect(chat.id)}
        className={`flex items-center p-4 cursor-pointer border-b border-gray-100 transition-colors duration-150 ${
          isActive
            ? "bg-blue-50 border-l-4 border-blue-600"
            : "hover:bg-gray-50"
        }`}>
        <div className='relative flex-shrink-0'>
          <div
            className={`w-11 h-11 rounded-full bg-gradient-to-br from-blue-400 to-blue-600 flex items-center justify-center text-white font-semibold ${
              chat.unread > 0 ? "ring-2 ring-blue-500" : ""
            }`}>
            {chat.name.charAt(0).toUpperCase()}
          </div>
        </div>

        <div className='flex-1 min-w-0 ml-3'>
          <div className='flex items-center justify-between mb-1'>
            <h3 className='text-sm font-medium text-gray-900 truncate'>
              {chat.name}
            </h3>
          </div>
          <p className='text-sm text-gray-500 truncate'>{chat.lastMessage}</p>
        </div>

        {chat.unread > 0 && (
          <div className='ml-2 flex-shrink-0'>
            <span className='inline-flex items-center justify-center w-6 h-6 text-xs font-medium text-white bg-blue-600 rounded-full'>
              {chat.unread}
            </span>
          </div>
        )}
      </div>
    );
  };

  return (
    <div className='flex h-screen bg-gray-50'>
      <div className='w-96 bg-white border-r border-gray-200 flex flex-col'>
        <div className='p-4 border-b border-gray-200 sticky top-0 bg-white z-10'>
          <div className='relative mb-4'>
            <Search className='absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5' />
            <input
              type='text'
              placeholder='Search'
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className='w-full pl-10 pr-4 py-2 border border-gray-300 rounded-full focus:outline-none focus:ring-2 focus:ring-blue-500'
            />
          </div>
          <div className='flex space-x-4 overflow-x-auto'>
            <button
              onClick={() => setActiveTab("all")}
              className={`px-4 py-2 text-sm font-medium whitespace-nowrap transition-colors duration-150 ${
                activeTab === "all"
                  ? "text-blue-600 border-b-2 border-blue-600"
                  : "text-gray-600 hover:text-gray-900"
              }`}>
              All
            </button>
            <button
              onClick={() => setActiveTab("unread")}
              className={`px-4 py-2 text-sm font-medium whitespace-nowrap transition-colors duration-150 ${
                activeTab === "unread"
                  ? "text-blue-600 border-b-2 border-blue-600"
                  : "text-gray-600 hover:text-gray-900"
              }`}>
              Unread
            </button>
          </div>
        </div>

        <div className='flex-1 overflow-y-auto'>
          {filteredChats.length > 0 ? (
            filteredChats.map((chat) => (
              <ChatListItem key={chat.id} chat={chat} />
            ))
          ) : (
            <div className='p-4 text-center text-gray-500'>
              {searchQuery
                ? `No chats found for "${searchQuery}"`
                : activeTab === "unread"
                ? "You have no unread messages."
                : "No chats available."}
            </div>
          )}
        </div>
      </div>

      <div className='flex-1 flex flex-col bg-gray-50'>
        {activeChat ? (
          <>
            <div className='bg-white border-b border-gray-200 p-4 flex items-center justify-between'>
              <div className='flex items-center'>
                <button
                  onClick={handleCloseChat}
                  className='mr-3 lg:hidden p-2 hover:bg-gray-100 rounded-full transition-colors'>
                  <ArrowLeft className='w-5 h-5 text-gray-600' />
                </button>
                <div className='w-10 h-10 rounded-full bg-gradient-to-br from-blue-400 to-blue-600 flex items-center justify-center text-white font-semibold'>
                  {activeChat.name.charAt(0).toUpperCase()}
                </div>
                <div className='ml-3'>
                  <h2 className='text-lg font-semibold text-gray-900'>
                    {activeChat.name}
                  </h2>
                  <p className='text-xs text-gray-500'>Online</p>
                </div>
              </div>
              <button className='p-2 hover:bg-gray-100 rounded-full transition-colors'>
                <MoreVertical className='w-5 h-5 text-gray-600' />
              </button>
            </div>

            <div className='flex-1 overflow-y-auto p-4 space-y-4'>
              {activeChat.messages.map((message) => (
                <div
                  key={message.id}
                  className={`flex ${
                    message.sender === "user" ? "justify-end" : "justify-start"
                  }`}>
                  <div
                    className={`max-w-xs lg:max-w-md xl:max-w-lg px-4 py-2 rounded-2xl ${
                      message.sender === "user"
                        ? "bg-blue-600 text-white"
                        : "bg-white text-gray-900 border border-gray-200"
                    }`}>
                    <p className='text-sm break-words'>{message.text}</p>
                    <p
                      className={`text-xs mt-1 ${
                        message.sender === "user"
                          ? "text-blue-100"
                          : "text-gray-500"
                      }`}>
                      {formatTime(message.timestamp)}
                    </p>
                  </div>
                </div>
              ))}
              <div ref={messagesEndRef} />
            </div>

            <div className='bg-white border-t border-gray-200 p-4'>
              <div className='flex items-center space-x-2'>
                <input
                  type='text'
                  value={messageInput}
                  onChange={(e) => setMessageInput(e.target.value)}
                  onKeyPress={(e) => e.key === "Enter" && handleSendMessage()}
                  placeholder='Type a message...'
                  className='flex-1 px-4 py-2 border border-gray-300 rounded-full focus:outline-none focus:ring-2 focus:ring-blue-500'
                />
                <button
                  onClick={handleSendMessage}
                  disabled={!messageInput.trim()}
                  className='p-3 bg-blue-600 text-white rounded-full hover:bg-blue-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed'>
                  <Send className='w-5 h-5' />
                </button>
              </div>
            </div>
          </>
        ) : (
          <div className='flex-1 flex items-center justify-center'>
            <div className='text-center'>
              <div className='text-gray-400 text-lg mb-2'>Select chat</div>
              <p className='text-gray-500 text-sm'>
                Choose a conversation to start messaging
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default ChatList;
