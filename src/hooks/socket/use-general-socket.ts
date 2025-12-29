import { Client } from "@stomp/stompjs";
import { useEffect, useRef, useState } from "react";
import SockJS from "sockjs-client";
import { getAuthToken } from "@/utils/token-service";

export function useStompSocket() {
  const clientRef = useRef<Client | null>(null);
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
      onConnect: () => {
        console.log("STOMP connected");
        setConnected(true);
      },
      onStompError: frame => {
        console.error("Broker error", frame);
      },
      onWebSocketClose: () => {
        setConnected(false);
      },
    });

    client.activate();
    clientRef.current = client;

    return () => {
      client.deactivate();
    };
  }, [token]);

  return {
    client: clientRef.current,
    connected,
  };
}
