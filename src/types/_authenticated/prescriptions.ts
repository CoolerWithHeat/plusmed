/**
 * Prescription TypeScript Types
 * Based on the existing prescription implementation
 */

// ============================================================================
// Base Types
// ============================================================================

/**
 * Represents a single intake time for a drug with dosage information
 */
export interface DrugTakeTime {
	/** Time of intake in HH:mm format (e.g., "08:00", "14:30") */
	take_time: string;
	/** Dosage amount */
	drug_dose: number;
	/** Unit of dosage (e.g., "ml", "mg", "tablet") */
	dose_unit: string;
}

/**
 * Represents a drug prescription with all medication details
 */
export interface DrugPrescription {
	/** Unique identifier for the drug prescription (optional for creation) */
	id?: number;
	/** Name of the prescribed drug */
	drug_name: string;
	/** Start date of medication in ISO format (YYYY-MM-DDTHH:mm:ss) */
	start_date: string;
	/** Array of intake times with dosage information */
	take_times: DrugTakeTime[];
	/** Duration of treatment course: 0 for regular intake, otherwise number of days */
	course_duration: number;
	/** Number of times to take the medication per day */
	number_of_take_times: number;
	/** Periodicity of intake: 1 for every day, otherwise interval in days */
	take_periodicity: number;
}

/**
 * Drug information from search results
 */
export interface Drug {
	/** Unique identifier for the drug */
	id: number;
	/** Drug name */
	name: string;
	/** Drug description (optional) */
	description?: string;
}

// ============================================================================
// Request Types (for API calls)
// ============================================================================

/**
 * Request payload for creating a new prescription
 */
export interface CreatePrescriptionRequest {
	/** ID of the related appointment (optional) */
	appointmentId?: number | null;
	/** ID of the patient */
	patientId: number;
	/** Treatment plan or diagnosis */
	plan: string;
}

/**
 * Request payload for editing/adding drugs to a prescription
 */
export interface EditPrescriptionRequest {
	/** ID of the related appointment (optional) */
	appointmentId?: number | null;
	/** ID of the prescription to edit */
	appointmentPrescriptionId: number;
	/** Single drug prescription or array of drug prescriptions */
	drugPrescriptions: DrugPrescription | DrugPrescription[];
}

// ============================================================================
// Response Types (from API)
// ============================================================================

/**
 * Complete prescription information as returned from the API
 */
export interface IPrescription {
	/** Unique identifier for the prescription */
	id: number;
	/** Treatment plan or diagnosis */
	plan: string;
	/** Name of the patient */
	patientName: string;
	/** Name of the doctor */
	doctorName: string;
	/** Date when the prescription was created */
	createdDate: string;
	/** Array of drug prescriptions */
	patientDrugPrescriptions?: DrugPrescription[];
	/** ID of the patient (optional) */
	patientId?: number;
	/** ID of the related appointment (optional) */
	appointmentId?: number | null;
}

/**
 * Response after creating a prescription
 */
export interface CreatePrescriptionResponse {
	/** ID of the newly created prescription */
	id: number;
	/** Complete prescription data (optional) */
	data?: IPrescription;
}

/**
 * Response after editing a prescription
 */
export interface EditPrescriptionResponse {
	/** Success status */
	success: boolean;
	/** Updated prescription data (optional) */
	data?: IPrescription;
}
