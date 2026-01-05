// Treatment types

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
