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
	producer?: string;
	producerCountry?: string;
	price?: number;
	imageUrl?: string;
	instructions?: string;
	dosage?: string;
	sideEffects?: string;
	contraindications?: string;
	lastUpdatedDate?: string;
}

export interface DrugListParams {
	search?: string;
	categorySlug?: string;
	producerCountry?: string;
	producerCompany?: string;
	page?: string;
	limit?: string;
}

export interface DrugInfoParams {
	slug: string;
}

export interface ProducerCountry {
	id: number;
	name: string;
	code?: string;
}

export interface ProducerCompany {
	id: number;
	name: string;
	country?: string;
}
