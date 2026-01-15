export enum CallTypes {
	missedCall = "MISSED_CALL",
	endCall = "END_CALL",
	declineCall = "DECLINE_CALL",
	startCall = "START_CALL",
	acceptedCall = "ACCEPTED_CALL",
	continueCall = "CONTINUE_CALL",
	arrivedCall = "ARRIVED_CALL",
	joinedJitsi = "JOINED_JITSI",
	DIRECT_CALL = "DIRECT_CALL",
	INDIRECT_CALL = "INDIRECT_CALL",
}

export enum CallProviders {
	DOCTOR_TO_DOCTOR = "DOCTOR_TO_DOCTOR",
	PATIENT_TO_DOCTOR = "PATIENT_TO_DOCTOR",
	DOCTOR_TO_PATIENT = "DOCTOR_TO_PATIENT",
}
