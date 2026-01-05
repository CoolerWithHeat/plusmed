import { create } from "zustand";

interface SocketState {
	connected: boolean;
	setConnected: (val: boolean) => void;
}

export const useSocketStore = create<SocketState>((set) => ({
	connected: false,
	setConnected: (val: boolean) => set({ connected: val }),
}));
