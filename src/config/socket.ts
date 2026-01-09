import openSocket from "socket.io-client";

const socket = openSocket(
	import.meta.env.VITE_SOCKET_URL || "http://159.65.114.222",
	{
		reconnectionDelayMax: 10000,
		transports: ["websocket"],
	},
);

export { socket };
