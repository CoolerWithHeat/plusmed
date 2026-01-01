export interface ApiResponse<T> {
	data: T;
	success: boolean;
	message?: string;
	timestamp?: string;
	statusName?: string;
	totalPages?: number;
	totalElements?: number;
}

export interface PaginatedResponse<T> {
	object: T[];
	totalElements: number;
	totalPages: number;
	currentPage: number;
	count: number | null;
}

export interface PaginationParams {
	pageSize: string;
	page: string;
}
