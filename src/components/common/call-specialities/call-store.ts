import { create } from "zustand";
import type { StartCallResponse } from "../../../types/_authenticated/call";

export interface CallStoreState {
	currentCall: StartCallResponse | null;

	startCall: (callData: StartCallResponse) => void;
	endCall: () => void;
}

export const useCallStartStore = create<CallStoreState>()((set, get) => ({
	// Initial state
	currentCall: null,

	// Start a new call
	startCall: (callData: StartCallResponse) => {
		set({
			currentCall: callData,
		});
	},

	// End current call
	endCall: () => {
		const { currentCall } = get();
		if (currentCall) {
			set(() => ({
				currentCall: null,
			}));
		}
	},

	// Update current call
	updateCall: (updates: Partial<StartCallResponse>) => {
		set((state) => ({
			currentCall: state.currentCall ? { ...state.currentCall, ...updates } : null,
		}));
	},
}));
