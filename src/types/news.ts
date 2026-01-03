export interface News {
	id: number;
	title: string;
	content: string;
	slug: string;
	imageUrl?: string;
	publishedDate?: string;
	author?: string;
	category?: string;
	views?: number;
	summary?: string;
	tags?: string[];
	createdDate: string;
	link?: string;
	body: string;
}

export interface NewsListParams {
	page?: number;
	offset?: number;
	language?: string;
}
