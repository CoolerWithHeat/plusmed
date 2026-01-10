import { useQuery } from "@tanstack/react-query";
import type {
	Alphabet,
	TreatmentLink,
	TreatmentSlugInfo,
	TreatmentsList,
	TreatmentDetailsResponse,
} from "@/types/treatments";
import { apiConfig } from "../axios";

export type {
	Alphabet,
	TreatmentsList,
	TreatmentSlugInfo,
	TreatmentLink,
	TreatmentDetailsResponse,
};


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
			staleTime: 5 * 60 * 1000, 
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
	): Promise<Array<TreatmentLink>> {
		const response = await apiConfig.get("/treatment/getAlphabet", {
			params: { alphabet: params.alphabet },
			headers: getLanguageHeaders(),
		});
		return response.data;
	}

	public useFetchTreatmentsByAlphabet(params: TreatmentParams) {
		const language = localStorage.getItem("language") || "uz-UZ";
		return useQuery<Array<TreatmentLink>>({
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
			staleTime: 10 * 60 * 1000, 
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

	/**
	 * Fetch complete treatment details including doctors, symptoms, and category info
	 * Similar to the pageProps pattern with treatmentAlphabetList, treatmentSymptoms, category, and treatmentDoctors
	 */
	public static async fetchTreatmentDetails(params: {
		category: string;
		page?: number;
		pageSize?: number;
	}): Promise<TreatmentDetailsResponse> {
		const response = await apiConfig.get("/treatment/getTreatmentDetails", {
			params: {
				category: params.category,
				page: params.page || 1,
				pageSize: params.pageSize || 10,
			},
			headers: getLanguageHeaders(),
		});
		return response.data;
	}

	public useFetchTreatmentDetails(params: {
		category: string;
		page?: number;
		pageSize?: number;
	}) {
		const language = localStorage.getItem("language") || "uz-UZ";
		return useQuery<TreatmentDetailsResponse>({
			queryKey: [
				"treatment-details",
				params.category,
				params.page,
				params.pageSize,
				language,
			],
			queryFn: () => TreatmentsService.fetchTreatmentDetails(params),
			enabled: !!params.category,
			staleTime: 5 * 60 * 1000,
		});
	}
}


export const getDoctorsByTreatments = async (lang = 'ru', data) => {
  const headers = {
    language: lang,
  };


return apiConfig.get('/treatment/getDoctorList', {
  params: data,
  headers: headers,
}).then(response => response.data);
};
