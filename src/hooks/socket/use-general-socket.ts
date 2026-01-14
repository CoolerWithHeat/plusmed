import { getAuthToken } from "@/utils/token-service";
import {
	Client,
	type IFrame,
	type IMessage,
	type StompSubscription,
} from "@stomp/stompjs";
import { useCallback, useEffect, useRef, useState } from "react";
import SockJS from "sockjs-client";

type PendingPublish = {
	destination: string;
	body: string;
	headers?: Record<string, string>;
};

type SavedSubscription = {
	id: string;
	destination: string;
	callback: (msg: IMessage) => void;
	headers?: Record<string, string>;
};

export type SocketSubscription = {
	id: string;
	unsubscribe: () => void;
};

let subscriptionIdCounter = 0;
const generateSubscriptionId = () =>
	`sub-${++subscriptionIdCounter}-${Date.now()}`;

export function useStompSocket() {
	const clientRef = useRef<Client | null>(null);
	const reconnectAttemptsRef = useRef<number>(0);
	const maxReconnectAttempts = 10;

	const pendingPublishes = useRef<PendingPublish[]>([]);
	const savedSubscriptions = useRef<SavedSubscription[]>([]);
	const activeSubscriptions = useRef<Map<string, StompSubscription>>(new Map());

	const [connected, setConnected] = useState(false);
	const token = getAuthToken();

	useEffect(() => {
		if (!token) return;

		const client = new Client({
			webSocketFactory: () => new SockJS(import.meta.env.VITE_SOCKET_URL, null, {
				transports: ['websocket', 'xhr-streaming', 'xhr-polling']
			}),
			connectHeaders: {
				Authorization: `Bearer ${token}`,
			},
			brokerURL: import.meta.env.VITE_SOCKET_URL.replace(/^http/, 'ws'),
			// Exponential backoff retry strategy
			reconnectDelay: 5000, // 5 seconds base delay

			beforeConnect: () => {
				if (reconnectAttemptsRef.current >= maxReconnectAttempts) {
					console.error("Max reconnect attempts reached");
					client.deactivate(); // Stop trying to reconnect
					return;
				}
				reconnectAttemptsRef.current++;
			},

			heartbeatIncoming: 10000,
			heartbeatOutgoing: 10000,

			onConnect: () => {
				console.log("STOMP CONNECTED");
				setConnected(true);
				reconnectAttemptsRef.current = 0; // Reset attempts on successful connection

				// Resubscribe to saved subscriptions
				savedSubscriptions.current.forEach((sub) => {
					const stompSub = client.subscribe(
						sub.destination,
						sub.callback,
						sub.headers,
					);
					activeSubscriptions.current.set(sub.id, stompSub);
				});

				// Publish pending messages
				pendingPublishes.current.forEach((msg) => {
					client.publish(msg);
				});

				pendingPublishes.current = [];
			},

			onDisconnect: () => {
				console.warn("STOMP DISCONNECTED");
				setConnected(false);
				activeSubscriptions.current.clear();
			},

			onWebSocketClose: (closeEvent) => {
				console.warn("WS CLOSED:", closeEvent.code, closeEvent.reason);
				setConnected(false);
				activeSubscriptions.current.clear();

				if (closeEvent.code === 4001 || closeEvent.code === 4002) {
					console.error("Authentication failed, stopping reconnection attempts");
					client.deactivate();
				}
			},

			onStompError: (frame) => {
				console.error("STOMP ERROR:", frame.headers.message);
			},

			onWebSocketError: (event) => {
				console.error("WebSocket error:", event);
			},
		});

		client.activate();
		clientRef.current = client;

		return () => {
			client.deactivate();
			clientRef.current = null;
			savedSubscriptions.current = [];
			activeSubscriptions.current.clear();
			reconnectAttemptsRef.current = 0;
			setConnected(false);
		};
	}, [token]);

	const publish = useCallback(
		(destination: string, body: unknown, headers?: Record<string, string>) => {
			const payload = typeof body === "string" ? body : JSON.stringify(body);

			if (!clientRef.current?.connected) {
				pendingPublishes.current.push({
					destination,
					body: payload,
					headers,
				});
				return;
			}

			clientRef.current.publish({
				destination,
				body: payload,
				headers,
			});
		},
		[],
	);

	const subscribe = useCallback(
		(
			destination: string,
			callback: (msg: IMessage) => void,
			headers?: Record<string, string>,
		): SocketSubscription => {
			const id = generateSubscriptionId();

			// 💾 SAVE FOR RECONNECT
			savedSubscriptions.current.push({ id, destination, callback, headers });

			// Subscribe if connected
			if (clientRef.current?.connected) {
				const stompSub = clientRef.current.subscribe(
					destination,
					callback,
					headers,
				);
				activeSubscriptions.current.set(id, stompSub);
			}

			// Return subscription object with proper cleanup
			return {
				id,
				unsubscribe: () => {
					// Remove from saved subscriptions to prevent re-subscription on reconnect
					savedSubscriptions.current = savedSubscriptions.current.filter(
						(s) => s.id !== id,
					);

					// Unsubscribe from active STOMP subscription if exists
					const activeSub = activeSubscriptions.current.get(id);
					if (activeSub) {
						activeSub.unsubscribe();
						activeSubscriptions.current.delete(id);
					}
				},
			};
		},
		[],
	);

	return {
		client: clientRef.current,
		connected,
		publish,
		subscribe,
	};
}
interface UseSocketReturn {
	socket: Client | null;
	isConnected: boolean;
	reconnect: () => void;
}

export function useSocket(): UseSocketReturn {
	const [socket, setSocket] = useState<Client | null>(null);
	const [isConnected, setIsConnected] = useState<boolean>(false);
	const socketRef = useRef<Client | null>(null);
	const reconnectAttemptsRef = useRef<number>(0);
	const isInitializingRef = useRef<boolean>(false);
	const maxReconnectAttempts = 5;

	useEffect(() => {
		// Prevent multiple initializations
		if (isInitializingRef.current || socketRef.current?.active) {
			return;
		}

		const token = getAuthToken();

		if (!token) {
			console.warn("No auth token available for WebSocket connection");
			return;
		}

		isInitializingRef.current = true;

		const stompClient = new Client({
			webSocketFactory: () => new SockJS(import.meta.env.VITE_SOCKET_URL, null, {
				transports: ['websocket', 'xhr-streaming', 'xhr-polling']
			}),
			connectHeaders: {
				Authorization: `Bearer ${token}`,
			},
			brokerURL: import.meta.env.VITE_SOCKET_URL.replace(/^http/, 'ws'),
			// Increase reconnect delay to prevent too many requests
			reconnectDelay: 10000, // 10 seconds
			
			// Disable automatic reconnection - we'll handle it manually
			debug: (str: string) => {
				if (import.meta.env.DEV) {
					console.log(str);
				}
			},

			onConnect: () => {
				console.log("Connected to WebSocket");
				setSocket(stompClient);
				setIsConnected(true);
				reconnectAttemptsRef.current = 0;
				isInitializingRef.current = false;
			},

			onDisconnect: () => {
				console.log("Disconnected from WebSocket");
				setIsConnected(false);
				setSocket(null);
				isInitializingRef.current = false;
			},

			onStompError: (frame: IFrame) => {
				console.error("STOMP error:", frame.headers.message, frame.body);
				setIsConnected(false);
				setSocket(null);
				isInitializingRef.current = false;

				// Authentication error - don't reconnect
				if (frame.headers.message?.includes("401")) {
					stompClient.deactivate();
				}
			},

			onWebSocketError: (event: Event) => {
				console.error("WebSocket error:", event);
				setIsConnected(false);
				setSocket(null);
				isInitializingRef.current = false;
			},

			onWebSocketClose: (closeEvent) => {
				console.log("WebSocket closed:", closeEvent.code, closeEvent.reason);
				setIsConnected(false);
				setSocket(null);
				isInitializingRef.current = false;

				// Auth failed or token expired
				if (closeEvent.code === 4001 || closeEvent.code === 4002) {
					console.error("Authentication failed, not reconnecting");
					stompClient.deactivate();
					return;
				}

				reconnectAttemptsRef.current++;

				// Max attempts reached
				if (reconnectAttemptsRef.current >= maxReconnectAttempts) {
					console.error("Maximum reconnection attempts reached");
					stompClient.deactivate();
				}
			},
		});

		stompClient.activate();
		socketRef.current = stompClient;

		return () => {
			if (socketRef.current?.active) {
				socketRef.current.deactivate();
			}
			socketRef.current = null;
			setSocket(null);
			setIsConnected(false);
			reconnectAttemptsRef.current = 0;
			isInitializingRef.current = false;
		};
	}, []); // Empty deps - only run once on mount

	const reconnect = useCallback(() => {
		console.log("Manual reconnection requested");
		
		// Deactivate existing connection first
		if (socketRef.current?.active) {
			socketRef.current.deactivate();
		}
		
		socketRef.current = null;
		reconnectAttemptsRef.current = 0;
		isInitializingRef.current = false;
		
		// Force re-render to trigger useEffect
		setSocket(null);
		setIsConnected(false);
	}, []);

	return {
		socket,
		isConnected,
		reconnect
	};
}
