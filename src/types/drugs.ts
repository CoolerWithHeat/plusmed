export interface DrugCategory {
	id: number;
	name: string;
	slug: string;
	description?: string;
	imageUrl?: string;
}

export interface Drug {
	id: number;
	name: string;
	slug: string;
	category?: string;
	categorySlug?: string;
	description?: string;
	activeIngredient?: string;
	producerCompany?: string;
	producerCountry?: string;
	price?: number;
	imageUrl?: string;
	instructions?: {
		title: string;
		body: string | null;
	}[];
	dosage?: string;
	sideEffects?: string;
	contraindications?: string;
	lastUpdatedDate?: string;
	atxCode?: string;
	address?: string;
}

export interface DrugListParams {
	name?: string;
	categorySlug?: string;
	producerCountry?: string;
	producerCompany?: string;
	sort?: "1" | "2";
	page?: string;
	limit?: string;
}

export interface DrugInfoParams {
	slug: string;
}

export type ProducerCountry = string[];

export type ProducerCompany = string[];
