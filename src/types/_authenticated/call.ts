import type { CallProviders, CallTypes } from "../../enums/call-types";

export interface DoctorAvailabilityResponse {
	doctorId: number;
	availableMinutes: number;
	extendable: boolean;
	usingDiscount: boolean;
	instantWithdrawal: boolean;
	readyToCall: boolean;
	success: boolean;
	isVipTariff: boolean;
	appointmentId: string;
	scheduleCall: boolean;
}
export interface StartCallResponse {
	action: CallTypes;
	appointmentId: number;
	patientId: number;
	doctorId: number;
	callerName: string;
	mobileNumber: string;
	incomingCall: boolean;
	availableMinutes: number;
	cardId: string;
	extendable: boolean;
	usingDiscount: boolean;
	instantWithdrawal: boolean;
	readyToCall: boolean;
	success: boolean;
	callId: number;
	type: CallProviders;
	scheduleCall: boolean;
	encounterUrl: string;
}
