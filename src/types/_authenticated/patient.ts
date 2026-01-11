export interface IPatient {
	appointmentId: number;
	doctorId: number;
	doctorName: string;
	patientId: number;
	patientName: string;
	patientImage: string;
	age: string;
	date: string;
	createdDate: string;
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
	reason: string;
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
	drug_name: string;
	course_duration: number;
	start_date: string;
	take_periodicity: number;
	number_of_take_times: number;
	take_times: ITakeTimes[];
	deleted?: boolean | null;
}

export interface ITakeTimes {
	dose_unit: string;
	drug_dose: string | number;
	take_time: string;
}

export interface IPrescription {
	id: number;
	patientId: number;
	doctorId: number;
	appointmentId: number;
	plan: string;
	doctorName: string;
	patientName?: string;
	additional_notes?: string;
	patientDrugPrescriptions: IPatientDrugPrescription[];
	createdDate: Date | string;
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
