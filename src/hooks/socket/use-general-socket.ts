import { getAuthToken } from "@/utils/token-service";
import { Client, type IMessage, type StompSubscription } from "@stomp/stompjs";
import { useEffect, useRef, useState } from "react";
import SockJS from "sockjs-client";

type PendingPublish = {
	destination: string;
	body: string;
	headers?: Record<string, string>;
};

type SavedSubscription = {
	destination: string;
	callback: (msg: IMessage) => void;
	headers?: Record<string, string>;
};

export function useStompSocket() {
	const clientRef = useRef<Client | null>(null);

	const pendingPublishes = useRef<PendingPublish[]>([]);
	const savedSubscriptions = useRef<SavedSubscription[]>([]);

	const [connected, setConnected] = useState(false);
	const token = getAuthToken();

	useEffect(() => {
		if (!token) return;

		const client = new Client({
			webSocketFactory: () =>
				new SockJS(import.meta.env.VITE_SOCKET_URL),

			connectHeaders: {
				Authorization: `Bearer ${token}`,
			},

			reconnectDelay: 3000,
			heartbeatIncoming: 10000,
			heartbeatOutgoing: 10000,

			onConnect: () => {
				console.log("STOMP CONNECTED");
				setConnected(true);

				// 🔁 RESUBSCRIBE
				savedSubscriptions.current.forEach(sub => {
					client.subscribe(
						sub.destination,
						sub.callback,
						sub.headers,
					);
				});

				// 📤 FLUSH PUBLISH QUEUE
				pendingPublishes.current.forEach(msg => {
					client.publish(msg);
				});

				pendingPublishes.current = [];
			},

			onDisconnect: () => {
				console.warn("STOMP DISCONNECTED");
				setConnected(false);
			},

			onWebSocketClose: () => {
				console.warn("WS CLOSED");
				setConnected(false);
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
			setConnected(false);
		};
	}, [token]);

	// 📤 SAFE PUBLISH
	const publish = (
		destination: string,
		body: unknown,
		headers?: Record<string, string>,
	) => {
		const payload =
			typeof body === "string" ? body : JSON.stringify(body);

		if (!clientRef.current?.connected) {
			// 🧺 QUEUE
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
	};

	// 📥 SAFE SUBSCRIBE
	const subscribe = (
		destination: string,
		callback: (msg: IMessage) => void,
		headers?: Record<string, string>,
	): StompSubscription | undefined => {
		// 💾 SAVE FOR RECONNECT
		savedSubscriptions.current.push({ destination, callback, headers });

		if (!clientRef.current?.connected) return;

		return clientRef.current.subscribe(
			destination,
			callback,
			headers,
		);
	};

	return {
		client: clientRef.current,
		connected,
		publish,
		subscribe,
	};
}
