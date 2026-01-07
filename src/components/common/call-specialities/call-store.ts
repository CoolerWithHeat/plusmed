import { create } from "zustand";
import type { StartCallResponse } from "../../../types/_authenticated/call";

export interface CallStoreState {
	currentCall: StartCallResponse | null;

	startCall: (callData: StartCallResponse) => void;
	endCall: () => void;

	isCalling: boolean;

	setIsCalling: (isCalling: boolean) => void;
}

export const useCallStartStore = create<CallStoreState>()((set, get) => ({
	currentCall: null,
	isCalling: false,

	startCall: (callData: StartCallResponse) => {
		set({
			currentCall: callData,
		});
	},

	endCall: () => {
		const { currentCall } = get();
		if (currentCall) {
			set(() => ({
				currentCall: null,
			}));
		}
	},

	setIsCalling: (isCalling: boolean) => {
		set({
			isCalling,
		});
	},
}));
