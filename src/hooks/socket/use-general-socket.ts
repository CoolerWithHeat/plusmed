import {
	Client,
	type IFrame,
	type IMessage,
	type StompSubscription,
} from "@stomp/stompjs";
import { useCallback, useEffect, useRef, useState } from "react";
import SockJS from "sockjs-client";
import { getAuthToken } from "@/utils/token-service";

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

	const pendingPublishes = useRef<PendingPublish[]>([]);
	const savedSubscriptions = useRef<SavedSubscription[]>([]);
	const activeSubscriptions = useRef<Map<string, StompSubscription>>(new Map());

	const [connected, setConnected] = useState(false);
	const token = getAuthToken();

	useEffect(() => {
		if (!token) return;

		const client = new Client({
			webSocketFactory: () => new SockJS(import.meta.env.VITE_SOCKET_URL),

			connectHeaders: {
				Authorization: `Bearer ${token}`,
			},

			reconnectDelay: 300,
			heartbeatIncoming: 10000,
			heartbeatOutgoing: 10000,

			onConnect: () => {
				console.log("STOMP CONNECTED");
				setConnected(true);

				savedSubscriptions.current.forEach((sub) => {
					const stompSub = client.subscribe(
						sub.destination,
						sub.callback,
						sub.headers,
					);
					activeSubscriptions.current.set(sub.id, stompSub);
				});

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

			onWebSocketClose: () => {
				console.warn("WS CLOSED");
				setConnected(false);
				activeSubscriptions.current.clear();
			},

			onStompError: (frame) => {
				console.error("STOMP ERROR:", frame.headers.message);
			},
		});

		client.activate();
		clientRef.current = client;

		return () => {
			client.deactivate();
			clientRef.current = null;
			savedSubscriptions.current = [];
			activeSubscriptions.current.clear();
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
}

export function useSocket(): UseSocketReturn {
	const [socket, setSocket] = useState<Client | null>(null);
	const [isConnected, setIsConnected] = useState<boolean>(false);
	const socketRef = useRef<Client | null>(null);

	useEffect(() => {
		const token = getAuthToken();

		if (!token) {
			return; // Don't attempt connection without token
		}

		const stompClient = new Client({
			webSocketFactory: () => new SockJS(import.meta.env.VITE_SOCKET_URL),
			connectHeaders: {
				Authorization: `Bearer ${token}`,
			},
			reconnectDelay: 300,
			debug: (str: string) => {
				if (import.meta.env.DEV) {
					console.log(str);
				}
			},
			onConnect: () => {
				console.log("Connected to WebSocket");
				setSocket(stompClient);
				setIsConnected(true);
			},
			onDisconnect: () => {
				console.log("Disconnected from WebSocket");
				setIsConnected(false);
				setSocket(null);
			},
			onStompError: (frame: IFrame) => {
				console.error("STOMP error:", frame.headers.message, frame.body);
				setIsConnected(false);
				setSocket(null);
			},
			onWebSocketError: (event: Event) => {
				console.error("WebSocket error:", event);
				setIsConnected(false);
				setSocket(null);
			},
		});

		// Activate the client
		stompClient.activate();
		socketRef.current = stompClient;

		// Cleanup function
		return () => {
			if (socketRef.current?.active) {
				socketRef.current.deactivate();
			}
			setSocket(null);
			setIsConnected(false);
		};
	}, []);

	return { socket, isConnected };
}
