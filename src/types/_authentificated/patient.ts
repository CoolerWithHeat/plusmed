export interface IPatient {
	appointmentId: number;
	doctorId: number;
	doctorName: string;
	patientId: number;
	patientName: string;
	patientImage: string;
	age: string;
	date: string;
	timeSlot: string;
	cancelledBy: string;
	status: string;
	appointmentType: string;
	mobileNumber: string;
	rating: number;
	hasCalls: boolean;
	callCount: number;
	charge: number;
	fee: number;
	isCanceled: boolean;
	cancelledReason: string;
	encounterStatus: string;
	doctorImage: string;
	doctorGender: string;
	callState: number;
	offline: boolean;
}

export interface IPatientsResponse {
	status: number;
	message: string;
	page: number;
	offset: number;
	totalSize: number;
	totalPages: number;
	appointmentResponses: IPatient[];
}
