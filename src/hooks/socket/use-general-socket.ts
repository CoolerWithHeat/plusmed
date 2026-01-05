import { useSocketStore } from "@/stores/socket-store";
import { getAuthToken } from "@/utils/token-service";
import { Client, type IMessage, type StompSubscription } from "@stomp/stompjs";
import { useEffect, useRef } from "react";
import SockJS from "sockjs-client";

export function useStompSocket() {
	const clientRef = useRef<Client | null>(null);
	const token = getAuthToken();

	const connected = useSocketStore((state) => state.connected);
	const setConnected = useSocketStore((state) => state.setConnected);

	useEffect(() => {
		if (!token) return;

		console.group("🧩 STOMP INIT");

		const client = new Client({
			webSocketFactory: () => {
				console.log(
					"🔌 Creating SockJS connection →",
					import.meta.env.VITE_SOCKET_URL,
				);
				return new SockJS(import.meta.env.VITE_SOCKET_URL);
			},

			connectHeaders: {
				Authorization: `Bearer ${token}`,
			},

			debug: (msg: string) => {
				// STOMP internal frames (SEND, CONNECT, SUBSCRIBE, etc.)
				console.log("🟣 STOMP DEBUG:", msg);
			},

			reconnectDelay: 3000,
			heartbeatIncoming: 10000,
			heartbeatOutgoing: 10000,

			onConnect: (frame) => {
				console.log("✅ STOMP CONNECTED");
				console.log("📥 CONNECT FRAME:", frame.headers);
				setConnected(true);
			},

			onDisconnect: () => {
				console.warn("⚠️ STOMP DISCONNECTED");
				setConnected(false);
			},

			onStompError: (frame) => {
				console.error("🔥 STOMP ERROR");
				console.error("Message:", frame.headers["message"]);
				console.error("Details:", frame.body);
			},

			onWebSocketClose: (event) => {
				console.warn("❌ WS CLOSED", event);
				setConnected(false);
			},

			onWebSocketError: (event) => {
				console.error("💥 WS ERROR", event);
			},
		});

		client.activate();
		clientRef.current = client;

		console.groupEnd();

		return () => {
			console.log("🧹 STOMP CLEANUP");
			client.deactivate();
		};
	}, [token]);

	const publish = (
		destination: string,
		body: unknown,
		headers?: Record<string, string>,
	) => {
		if (!clientRef.current?.connected) {
			console.error("❌ STOMP publish failed: not connected");
			return;
		}

		const payload = typeof body === "string" ? body : JSON.stringify(body);

		console.group("📤 STOMP SEND");
		console.log("Destination:", destination);
		console.log("Headers:", headers);
		console.log("Body:", payload);
		console.groupEnd();

		clientRef.current.publish({
			destination,
			body: payload,
			headers,
		});
	};

	const subscribe = (
		destination: string,
		callback: (message: IMessage) => void,
		headers?: Record<string, string>,
	): StompSubscription | undefined => {
		if (!clientRef.current?.connected) {
			console.error("❌ STOMP subscribe failed: not connected");
			return;
		}

		console.group("📥 STOMP SUBSCRIBE");
		console.log("Destination:", destination);
		console.log("Headers:", headers);
		console.groupEnd();

		return clientRef.current.subscribe(
			destination,
			(message) => {
				console.group("📨 STOMP RECEIVE");
				console.log("From:", destination);
				console.log("Headers:", message.headers);
				console.log("Body:", message.body);
				console.groupEnd();

				callback(message);
			},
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
