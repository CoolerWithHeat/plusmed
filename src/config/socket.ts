import openSocket from "socket.io-client";

const socket = openSocket(
	import.meta.env.VITE_SOCKET_URL,
	{
		reconnectionDelayMax: 10000,
		transports: ["websocket"],
	},
);

export { socket };
