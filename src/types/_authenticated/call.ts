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
