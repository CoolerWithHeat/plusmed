import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { StartCallResponse } from "../../../types/_authenticated/call";

export interface CallStoreState {
	// Current active call
	currentCall: StartCallResponse | null;

	// Call history
	callHistory: StartCallResponse[];

	// Loading states
	isLoading: boolean;
	isConnecting: boolean;

	// Actions
	startCall: (callData: StartCallResponse) => void;
	endCall: () => void;
	updateCall: (updates: Partial<StartCallResponse>) => void;
	addToHistory: (call: StartCallResponse) => void;
	clearHistory: () => void;
	setLoading: (loading: boolean) => void;
	setConnecting: (connecting: boolean) => void;
}

// Create the store
export const useCallStartStore = create<CallStoreState>()(
	persist(
		(set, get) => ({
			// Initial state
			currentCall: null,
			callHistory: [],
			isLoading: false,
			isConnecting: false,

			// Start a new call
			startCall: (callData: StartCallResponse) => {
				set({
					currentCall: callData,
					isConnecting: true,
				});
			},

			// End current call
			endCall: () => {
				const { currentCall } = get();
				if (currentCall) {
					set((state) => ({
						callHistory: [currentCall, ...state.callHistory],
						currentCall: null,
						isConnecting: false,
					}));
				}
			},

			// Update current call
			updateCall: (updates: Partial<StartCallResponse>) => {
				set((state) => ({
					currentCall: state.currentCall
						? { ...state.currentCall, ...updates }
						: null,
				}));
			},

			// Add call to history
			addToHistory: (call: StartCallResponse) => {
				set((state) => ({
					callHistory: [call, ...state.callHistory],
				}));
			},

			// Clear call history
			clearHistory: () => {
				set({ callHistory: [] });
			},

			// Set loading state
			setLoading: (loading: boolean) => {
				set({ isLoading: loading });
			},

			// Set connecting state
			setConnecting: (connecting: boolean) => {
				set({ isConnecting: connecting });
			},
		}),
		{
			name: "call-storage", // name for localStorage
			partialize: (state) => ({
				callHistory: state.callHistory,
			}), // only persist callHistory
		},
	),
);
