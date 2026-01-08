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
	speciality?: string[];
	doctorEducationLevels?: Array<{
		value: string;
		label: string;
	}>;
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

export interface IPatientVitals {
	height: number | null;
	weight: number | null;
	temperature: number | null;
	heart_beat: number | null;
	blood_pressure: number | null;
	blood_pressure2: number | null;
	bmi: number | null;
}

export interface IPatientDrugPrescription {
	id?: number;
	drugName?: string;
	dosage?: string;
	frequency?: string;
	duration?: string;
}

export interface IPrescription {
	id: number;
	patientId: number;
	doctorId: number;
	appointmentId: number;
	subjective: string;
	objective: string;
	assesment: string;
	plan: string;
	doctorName: string;
	patientDrugPrescriptions: IPatientDrugPrescription[];
}

export interface IPatientProfile {
	id: number;
	fullName: string;
	dob: string;
	gender: "0" | "1";
	email: string;
	profileImageUrl: string | null;
	vitals: IPatientVitals | null;
	patientDocumentList: Array<{
		patientDocumentId?: number;
		fileUrl?: string;
		imageThumbnailUrl?: string;
		documentName?: string;
		description?: string;
		message?: string;
	}>;
	prescriptionList: IPrescription[];
}
