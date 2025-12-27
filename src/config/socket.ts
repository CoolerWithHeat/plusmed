import { useCallback, useEffect, useRef, useState } from "react";
import { useLocation } from "react-router-dom";
import { io, type Socket } from "socket.io-client";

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
	socket: Socket | null;
	isConnected: boolean;
	error: Error | null;
}

interface UseSocketOptions {
	onConnect?: () => void;
	onError?: (error: Error) => void;
	onDisconnect?: (reason: string) => void;
	reconnectDelay?: number;
	autoReconnect?: boolean;
	maxReconnectAttempts?: number;
}

export function useSocket(options: UseSocketOptions = {}): UseSocketReturn {
	const {
		onConnect,
		onError,
		onDisconnect,
		reconnectDelay = 500,
		autoReconnect = true,
		maxReconnectAttempts = 5,
	} = options;

	const location = useLocation();

	const [socket, setSocket] = useState<Socket | null>(null);
	const [isConnected, setIsConnected] = useState(false);
	const [error, setError] = useState<Error | null>(null);

	const socketRef = useRef<Socket | null>(null);
	const reconnectAttempts = useRef(0);

	useEffect(() => {
		const token = getAuthToken();
		if (!token) return;

		let isMounted = true;
		let reconnectTimeout: ReturnType<typeof setTimeout> | null = null;

		const connect = () => {
			if (!isMounted || reconnectAttempts.current >= maxReconnectAttempts) return;

			try {
				// Cleanup old connection
				if (socketRef.current) {
					socketRef.current.disconnect();
					socketRef.current = null;
				}

				const socketUrl = location.pathname.includes("web-view")
					? socketConfig.ioSocketUrl || socketConfig.ioSocketUrl2
					: socketConfig.socketUrl;

				// Socket.IO configuration
				const socketInstance = io(socketUrl, {
					auth: {
						token: `Bearer ${token}`,
					},
					transports: ["websocket", "polling"], // Auto-fallback
					reconnection: false, // We'll handle reconnection manually
					autoConnect: true,
					forceNew: true, // Prevent reuse
					query: {
						path: location.pathname,
					},
				});

				socketRef.current = socketInstance;

				// Connection event handlers
				socketInstance.on("connect", () => {
					if (!isMounted) return;
					console.log("connected");

					reconnectAttempts.current = 0;
					setSocket(socketInstance);
					setIsConnected(true);
					setError(null);
					onConnect?.();
				});

				socketInstance.on("connect_error", (err: Error) => {
					if (!isMounted) return;

					const errorObj = new Error(`Socket connection error: ${err.message}`);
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
				});

				socketInstance.on("disconnect", (reason: string) => {
					if (!isMounted) return;

					setIsConnected(false);
					onDisconnect?.(reason);

					if (autoReconnect && reason !== "io client disconnect") {
						reconnectAttempts.current++;
						reconnectTimeout = setTimeout(
							connect,
							reconnectDelay * Math.min(reconnectAttempts.current * 2, 10),
						);
					}
				});

				socketInstance.on("error", (err: Error) => {
					if (!isMounted) return;
					setError(err);
					onError?.(err);
				});

				// Manually connect
				socketInstance.connect();
			} catch (e) {
				const err = e as Error;
				setError(err);
				onError?.(err);

				if (autoReconnect) {
					reconnectAttempts.current++;
					reconnectTimeout = setTimeout(
						connect,
						reconnectDelay * Math.min(reconnectAttempts.current * 2, 10),
					);
				}
			}
		};

		connect();

		return () => {
			isMounted = false;

			if (reconnectTimeout) {
				clearTimeout(reconnectTimeout);
			}

			if (socketRef.current) {
				socketRef.current.disconnect();
				onDisconnect?.("component unmount");
			}

			socketRef.current = null;
		};
	}, [
		location.pathname,
		reconnectDelay,
		autoReconnect,
		maxReconnectAttempts,
		onConnect,
		onError,
		onDisconnect,
	]);

	return { socket, isConnected, error };
}
export const useSocketSubscription = (
	socket: Socket | null,
	eventName: string,
	callback: (data: unknown) => void,
	dependencies: unknown[] = [],
) => {
	useEffect(() => {
		if (!socket || !eventName) return;

		socket.on(eventName, callback);

		return () => {
			socket.off(eventName, callback);
		};
	}, [socket, eventName, ...dependencies]);
};

export const useSocketEmit = (socket: Socket | null) => {
	const emit = useCallback(
		(
			eventName: string,
			data?: unknown,
			callback?: (response: unknown) => void,
		) => {
			if (!socket) {
				console.error("Socket not connected");
				return false;
			}

			return socket.emit(eventName, data, callback);
		},
		[socket],
	);

	return emit;
};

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

			for (const track of stream.getTracks()) {
				track.stop();
			}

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
