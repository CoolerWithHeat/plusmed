import { useQuery } from "@tanstack/react-query";
import type {
	Alphabet,
	TreatmentLink,
	TreatmentSlugInfo,
	TreatmentsList,
} from "@/types/treatments";
import { apiConfig } from "../axios";

export type { Alphabet, TreatmentsList, TreatmentSlugInfo, TreatmentLink };


const getLanguageHeaders = () => {
	const language = localStorage.getItem("language") || "uz-UZ";
	return { language };
};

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
	label: string; 
	slug: string;
	metaTitle: string;
	metaDesc: string;
}

export class TreatmentsService {
	
	public static async getTreatmentsAlphabetList(): Promise<Array<Alphabet>> {
		const response = await apiConfig.get("/treatment/getTreatmentAlphabet", {
			headers: getLanguageHeaders(),
		});
		return response?.data;
	}

	public useFetchTreatmentsAlphabetList() {
		const language = localStorage.getItem("language") || "uz-UZ";
		return useQuery<Array<Alphabet>>({
			queryKey: ["treatment-alphabet-list", language],
			queryFn: () => TreatmentsService.getTreatmentsAlphabetList(),
			staleTime: 5 * 60 * 1000, // Cache for 5 minutes
		});
	}

	
	public static async fetchTreatmentsList(): Promise<Array<TreatmentsList>> {
		const response = await apiConfig.get("/treatment/list", {
			headers: getLanguageHeaders(),
		});
		return response.data;
	}

	public useFetchTreatmentsList() {
		const language = localStorage.getItem("language") || "uz-UZ";
		return useQuery<Array<TreatmentsList>>({
			queryKey: ["treatment-lists", language],
			queryFn: () => TreatmentsService.fetchTreatmentsList(),
			staleTime: 5 * 60 * 1000, // Cache for 5 minutes
		});
	}


	public static async fetchTreatmentsByAlphabet(
		params: TreatmentParams,
	): Promise<Array<Treatment>> {
		const response = await apiConfig.get("/treatment/getAlphabet", {
			params: { alphabet: params.alphabet },
			headers: getLanguageHeaders(),
		});
		return response.data;
	}

	public useFetchTreatmentsByAlphabet(params: TreatmentParams) {
		const language = localStorage.getItem("language") || "uz-UZ";
		return useQuery<Array<Treatment>>({
			queryKey: ["treatment-by-alphabet", params.alphabet, language],
			queryFn: () => TreatmentsService.fetchTreatmentsByAlphabet(params),
			enabled: !!params.alphabet,
			staleTime: 5 * 60 * 1000,
		});
	}

	
	public static async fetchTreatmentSlugList(): Promise<TreatmentSlugInfo[]> {
		const response = await apiConfig.get<TreatmentSlugInfo[]>(
			"/treatment/getTreatmentSlugList",
			{ headers: getLanguageHeaders() },
		);
		return response?.data;
	}

	public useFetchTreatmentSlugList() {
		const language = localStorage.getItem("language") || "uz-UZ";
		return useQuery({
			queryKey: ["treatment-slug-list", language],
			queryFn: () => TreatmentsService.fetchTreatmentSlugList(),
			staleTime: 10 * 60 * 1000, // Cache longer as this data rarely changes
		});
	}

	
	public static async fetchTreatmentInfo(params: TreatmentParams) {
		const response = await apiConfig.get("/treatment/getTreatment", {
			params: { treatment: params.treatment },
			headers: getLanguageHeaders(),
		});
		return response.data;
	}

	public useFetchTreatmentInfo(params: TreatmentParams) {
		const language = localStorage.getItem("language") || "uz-UZ";
		return useQuery({
			queryKey: ["treatment-info", params.treatment, language],
			queryFn: () => TreatmentsService.fetchTreatmentInfo(params),
			enabled: !!params.treatment,
			staleTime: 5 * 60 * 1000,
		});
	}

	
	public static async fetchSymptomByThreatment(params: TreatmentParams) {
		const response = await apiConfig.get("/treatment/get", {
			params: { treatment: params.category },
			headers: getLanguageHeaders(),
		});

		return response.data;
	}

	public useFetchSymptomByThreatment(params: TreatmentParams) {
		const language = localStorage.getItem("language") || "uz-UZ";
		return useQuery({
			queryKey: ["symptoms-by-treatment", params.category, language],
			queryFn: () => TreatmentsService.fetchSymptomByThreatment(params),
			enabled: !!params.category,
			staleTime: 5 * 60 * 1000,
		});
	}

	public static async fetchDoctorsByTreatments(params: TreatmentDoctorsParams) {
		const payload = {
			page: params.page,
			pageSize: params.pageSize,
			slugList: params.slugList,
			name: params.name ?? "",
		};

		const response = await apiConfig.post("/symptom/getDoctorList", payload, {
			headers: getLanguageHeaders(),
		});

		return response.data?.data ?? response.data;
	}

	public useFetchDoctorsByTreatments(params: TreatmentDoctorsParams) {
		const language = localStorage.getItem("language") || "uz-UZ";
		return useQuery({
			queryKey: ["doctors-by-treatment", params.slugList, params.page, language],
			queryFn: () => TreatmentsService.fetchDoctorsByTreatments(params),
			enabled: params.slugList.length > 0, // clean & deterministic
			staleTime: 5 * 60 * 1000,
		});
	}
}
