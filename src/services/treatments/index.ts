// src/services/treatments/index.ts
import { useQuery } from "@tanstack/react-query";
import { apiConfig } from "../axios";
import type { Alphabet, TreatmentsList, TreatmentSlugInfo, TreatmentLink } from "@/types/treatments";

// Re-export types for convenience
export type { Alphabet, TreatmentsList, TreatmentSlugInfo, TreatmentLink };

interface TreatmentParams {
	alphabet?: string;
	treatment?: string;
	category?: string;
	slug?: string;
}

export interface TreatmentDoctorsParams {
	slugList: Array<string>;
	page: number;
	pageSize: number;
	name: string;
}

export interface Treatment {
	title: string;
	label: string; // Translated field from backend
	slug: string;
	metaTitle: string;
	metaDesc: string;
}

export class TreatmentsService {
	// 1. GET TREATMENT ALPHABET LIST API
	// Purpose: Retrieve the list of all alphabet letters used to organize treatments
	public static async getTreatmentsAlphabetList(): Promise<Array<Alphabet>> {
		const response = await apiConfig.get("/treatment/getTreatmentAlphabet");
		return response?.data;
	}

	public useFetchTreatmentsAlphabetList() {
		return useQuery<Array<Alphabet>>({
			queryKey: ["treatment-alphabet-list"],
			queryFn: () => TreatmentsService.getTreatmentsAlphabetList(),
			staleTime: 5 * 60 * 1000, // Cache for 5 minutes
		});
	}

	// 2. GET TREATMENTS LIST API
	// Purpose: Retrieve complete list of all treatments grouped by alphabet letters
	public static async fetchTreatmentsList(): Promise<Array<TreatmentsList>> {
		const response = await apiConfig.get("/treatment/list");
		return response.data;
	}

	public useFetchTreatmentsList() {
		return useQuery<Array<TreatmentsList>>({
			queryKey: ["treatment-lists"],
			queryFn: () => TreatmentsService.fetchTreatmentsList(),
			staleTime: 5 * 60 * 1000, // Cache for 5 minutes
		});
	}

	// 3. GET TREATMENTS BY ALPHABET API
	// Purpose: Get all treatments that start with a specific alphabet letter
	public static async fetchTreatmentsByAlphabet(
		params: TreatmentParams,
	): Promise<Array<Treatment>> {
		const response = await apiConfig.get("/treatment/getAlphabet", {
			params: { alphabet: params.alphabet },
		});
		return response.data;
	}

	public useFetchTreatmentsByAlphabet(params: TreatmentParams) {
		return useQuery<Array<Treatment>>({
			queryKey: ["treatment-by-alphabet", params.alphabet],
			queryFn: () => TreatmentsService.fetchTreatmentsByAlphabet(params),
			enabled: !!params.alphabet,
			staleTime: 5 * 60 * 1000,
		});
	}

	// 4. GET TREATMENT SLUG LIST API
	// Purpose: Retrieve list of all treatment slugs with page count information for Static Site Generation
	public static async fetchTreatmentSlugList(): Promise<TreatmentSlugInfo[]> {
		const response = await apiConfig.get<TreatmentSlugInfo[]>(
			"/treatment/getTreatmentSlugList",
		);
		return response?.data;
	}

	public useFetchTreatmentSlugList() {
		return useQuery({
			queryKey: ["treatment-slug-list"],
			queryFn: () => TreatmentsService.fetchTreatmentSlugList(),
			staleTime: 10 * 60 * 1000, // Cache longer as this data rarely changes
		});
	}

	// 5. GET TREATMENT INFO API
	// Purpose: Retrieve detailed information about a specific treatment
	public static async fetchTreatmentInfo(params: TreatmentParams) {
		const response = await apiConfig.get("/treatment/getTreatment", {
			params: { treatment: params.treatment },
		});
		return response.data;
	}

	public useFetchTreatmentInfo(params: TreatmentParams) {
		return useQuery({
			queryKey: ["treatment-info", params.treatment],
			queryFn: () => TreatmentsService.fetchTreatmentInfo(params),
			enabled: !!params.treatment,
			staleTime: 5 * 60 * 1000,
		});
	}

	// 6. GET SYMPTOMS BY TREATMENT API
	// Purpose: Retrieve symptoms/categories that are related to a specific treatment
	public static async fetchSymptomByThreatment(params: TreatmentParams) {
		const response = await apiConfig.get("/treatment/get", {
			params: { treatment: params.category },
		});

		return response.data;
	}

	public useFetchSymptomByThreatment(params: TreatmentParams) {
		return useQuery({
			queryKey: ["symptoms-by-treatment", params.category],
			queryFn: () => TreatmentsService.fetchSymptomByThreatment(params),
			enabled: !!params.category,
			staleTime: 5 * 60 * 1000,
		});
	}

	public static async fetchDoctorsByTreatments(
		params: TreatmentDoctorsParams
	) {
		const payload = {
			page: params.page,
			pageSize: params.pageSize,
			slugList: params.slugList,
			name: params.name ?? "",
		};

		// Try POST instead of GET (backend might support both)
		const response = await apiConfig.post("/treatment/getDoctorList", payload);

		return response.data?.data ?? response.data;
	}


	public useFetchDoctorsByTreatments(params: TreatmentDoctorsParams) {
		return useQuery({
			queryKey: ["doctors-by-treatment", params.slugList, params.page],
			queryFn: () => TreatmentsService.fetchDoctorsByTreatments(params),
			enabled: params.slugList.length > 0, // clean & deterministic
			staleTime: 5 * 60 * 1000,
		});
	}

}
