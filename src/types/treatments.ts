// Treatment types

import type { Doctor } from "./doctor";

export interface TreatmentLink {
	slug: string;
	title: string;
	label: string; // Translated field from backend
}

export interface TreatmentsList {
	letter: string;
	links: TreatmentLink[];
}

export interface Alphabet {
	label: string;
	slug: string;
}

export interface TreatmentSlugInfo {
	slug: string;
	pageCount?: number;
}

export interface TreatmentSymptom {
	title: string;
	slug: string;
	specialistSlug: string;
}

export interface TreatmentCategory {
	title: string;
	slug: string;
	metaTitle: string;
	metaDesc: string;
}

export interface TreatmentDoctorsResponse {
	size: number;
	doctorList: Doctor[];
	totalPages: number;
	totalElements: number;
}

export interface TreatmentDetailsResponse {
	treatmentAlphabetList: Alphabet[];
	treatmentSymptoms: TreatmentSymptom[];
	category: TreatmentCategory;
	treatmentDoctors: TreatmentDoctorsResponse;
}
