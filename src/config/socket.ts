import { useCallback, useEffect, useRef, useState } from "react";
import { useLocation } from "react-router-dom";
import SockJS from "sockjs-client";
import Stomp, { type Client, type Frame } from "stompjs";

import MessageRingtone from "@/assets/ringtones/message-ringtone.mp3";
import { socketConfig } from "@/constants/socket-url";
import { getAuthToken } from "@/utils/token-service";

export interface Chat {
	id: string | number;
	lastConversationTime?: string;
	object?: Record<string, unknown>;
	messages?: Message[];
	currentPage?: number;
	count?: number;
}

export interface Message {
	chatId: string | number;
	[key: string]: unknown;
}

interface UseSocketReturn {
	socket: Client | null;
	isConnected: boolean;
	error: Error | null;
}

interface UseSocketOptions {
	onConnect?: (frame?: Frame) => void;
	onError?: (error: Error) => void;
	onDisconnect?: () => void;
	reconnectDelay?: number;
	autoReconnect?: boolean;
}

export function useSocket(options: UseSocketOptions = {}): UseSocketReturn {
	const {
		onConnect,
		onError,
		onDisconnect,
		reconnectDelay = 500,
		autoReconnect = true,
	} = options;

	const location = useLocation();

	const [socket, setSocket] = useState<Client | null>(null);
	const [isConnected, setIsConnected] = useState(false);
	const [error, setError] = useState<Error | null>(null);

	const stompRef = useRef<Client | null>(null);
	const sockRef = useRef<unknown | null>(null);

	const reconnectAttempts = useRef(0);
	const MAX_RECONNECT = 5;

	useEffect(() => {
		const token = getAuthToken();
		if (!token) return;

		let isMounted = true;
		let reconnectTimeout: ReturnType<typeof setTimeout> | null = null;

		const connect = () => {
			if (!isMounted || reconnectAttempts.current >= MAX_RECONNECT) return;

			try {
				// Polyfill global if not defined
				if (typeof global === "undefined" && typeof window !== "undefined") {
					window.global = window;
				}

				const socketUrl = location.pathname.includes("web-view")
					? socketConfig.ioSocketUrl || socketConfig.ioSocketUrl2
					: socketConfig.socketUrl;

				/* cleanup old connection */
				stompRef.current?.disconnect(() => {});
				sockRef.current = null;

				const sock = new SockJS(socketUrl);
				sockRef.current = sock;

				const stomp = Stomp.over(sock);
				stompRef.current = stomp;

				// @ts-expect-error
				stomp.connect(
					{ Authorization: `Bearer ${token}` },
					(frame?: Frame) => {
						if (!isMounted) return;

						reconnectAttempts.current = 0;
						setSocket(stomp);
						setIsConnected(true);
						setError(null);

						onConnect?.(frame);
					},
					(err: string | Error) => {
						if (!isMounted) return;

						const errorObj = typeof err === "string" ? new Error(err) : err;

						setError(errorObj);
						setIsConnected(false);
						onError?.(errorObj);

						if (autoReconnect) {
							reconnectAttempts.current++;

							reconnectTimeout = setTimeout(
								connect,
								reconnectDelay * Math.min(reconnectAttempts.current * 2, 10),
							);
						}
					},
				);
			} catch (e) {
				const err = e as Error;
				setError(err);
				onError?.(err);
			}
		};

		connect();

		return () => {
			isMounted = false;

			if (reconnectTimeout) {
				clearTimeout(reconnectTimeout);
			}

			const stomp = stompRef.current;

			if (stomp?.connected) {
				stomp.disconnect(() => {
					onDisconnect?.();
				});
			}

			stompRef.current = null;
			sockRef.current = null;
		};
	}, [location.pathname, reconnectDelay, autoReconnect, onConnect]);

	return { socket, isConnected, error };
}

export function useChatNotification(webView = false) {
	const [badgeCount, setBadgeCount] = useState(0);
	const audioRef = useRef<HTMLAudioElement | null>(null);

	useEffect(() => {
		audioRef.current = new Audio(MessageRingtone);
		return () => {
			audioRef.current?.pause();
			audioRef.current = null;
		};
	}, []);

	const handleChatList = useCallback(
		(chat: Chat, oldBadge = 0) => {
			if (chat.count && chat.count !== oldBadge) {
				setBadgeCount(chat.count);

				if (!webView) {
					audioRef.current?.play().catch(() => {});
				}
			}
		},
		[webView],
	);

	const resetBadge = useCallback(() => {
		setBadgeCount(0);
	}, []);

	return { badgeCount, handleChatList, resetBadge };
}

export function useSortedChatList(initial: Chat[] = []) {
	const [chatList, setChatList] = useState<Chat[]>(initial);

	const sortByTime = (list: Chat[]) =>
		list.sort((a, b) =>
			(b.lastConversationTime || "").localeCompare(a.lastConversationTime || ""),
		);

	const addOrUpdateChat = useCallback((chat: Chat) => {
		setChatList((prev) => {
			const index = prev.findIndex((c) => c.id === chat.id);
			if (index === -1) return sortByTime([...prev, chat]);

			const copy = [...prev];
			copy[index] = chat;
			return sortByTime(copy);
		});
	}, []);

	const removeChat = useCallback((id: string | number) => {
		setChatList((prev) => prev.filter((c) => c.id !== id));
	}, []);

	return {
		chatList,
		setChatList,
		addOrUpdateChat,
		removeChat,
	};
}

export function useBrowserSupport() {
	const [isSupported, setIsSupported] = useState<boolean | null>(null);
	const [isChecking, setIsChecking] = useState(false);
	const [error, setError] = useState<Error | null>(null);

	const checkBrowserSupport = useCallback(async () => {
		setIsChecking(true);
		setError(null);

		try {
			if (!navigator.mediaDevices?.getUserMedia) {
				throw new Error("getUserMedia not supported");
			}

			const stream = await navigator.mediaDevices.getUserMedia({
				audio: true,
				video: true,
			});

			// biome-ignore lint/suspicious/useIterableCallbackReturn: <explanation>
			stream.getTracks().forEach((t) => t.stop());
			setIsSupported(true);
			return true;
		} catch (e) {
			setIsSupported(false);
			setError(e as Error);
			return false;
		} finally {
			setIsChecking(false);
		}
	}, []);

	useEffect(() => {
		checkBrowserSupport();
	}, [checkBrowserSupport]);

	return { isSupported, isChecking, error, checkBrowserSupport };
}

export function useEncounterUrl() {
	const setEncounterUrl = (url: string) =>
		sessionStorage.setItem("encounterUrl", url);

	const getEncounterUrl = () => sessionStorage.getItem("encounterUrl");

	const removeEncounterUrl = () => sessionStorage.removeItem("encounterUrl");

	return { setEncounterUrl, getEncounterUrl, removeEncounterUrl };
}

export function useMessenger() {
	const socket = useSocket();
	const browser = useBrowserSupport();
	const encounter = useEncounterUrl();
	const notification = useChatNotification();
	const chats = useSortedChatList();

	return {
		socket: socket.socket,
		isSocketConnected: socket.isConnected,
		socketError: socket.error,
		...browser,
		...encounter,
		...notification,
		...chats,
	};
}
