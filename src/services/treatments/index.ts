import { useQuery } from "@tanstack/react-query";
import { apiConfig } from "../axios";

interface TreatmentParams {
	alphabet?: string;
	treatment?: string;
	category?: string;
	slug?: string;
}

interface Treatment {
	title: string;
	slug: string;
	metaTitle: string;
	metaDesc: string;
}

export interface TreatmentsList {
	letter: string;
	count?: number;
	slug?: string;
	links?: Treatment[];
}

export interface Alphabet {
	label: string;
	slug: string;
}

export class TreatmentsService {
	// get treatments by alphabet
	public static async getTreatmentsAlphabetList(): Promise<Array<Alphabet>> {
		const response = await apiConfig.get("/treatment/getTreatmentAlphabet");
		return response?.data;
	}

	public useFetchTreatmentsAlphabetList() {
		return useQuery<Array<Alphabet>>({
			queryKey: ["getAlphabetList"],
			queryFn: () => TreatmentsService.getTreatmentsAlphabetList(),
		});
	}

	// get treatments
	public static async fetchTreatmentsList(): Promise<Array<TreatmentsList>> {
		const response = await apiConfig.get("/treatment/list");
		return response.data;
	}

	public useFetchTreatmentsList() {
		return useQuery<Array<TreatmentsList>>({
			queryKey: ["threatment-lists"],
			queryFn: () => TreatmentsService.fetchTreatmentsList(),
		});
	}

	public static async fetchTreatmentsByAlphabet(
		params: TreatmentParams,
	): Promise<Array<Treatment>> {
		const response = await apiConfig.get(
			`/treatment/getAlphabet?alphabet=${params.alphabet}`,
		);
		return response.data;
	}

	public useFetchTreatmentsByAlphabet(params: TreatmentParams) {
		return useQuery<Array<Treatment>>({
			queryKey: ["threatment-by-alphabet", params.alphabet],
			queryFn: () => TreatmentsService.fetchTreatmentsByAlphabet(params),
		});
	}

	public static async fetchDoctorsByTreatments(params: TreatmentParams) {
		const response = await apiConfig.post(`/treatment/getDoctorList`, params);
		return response.data;
	}

	public useFetchDoctorsByTreatments(params: TreatmentParams) {
		return useQuery({
			queryKey: ["doctors-by-treatment", params.category],
			queryFn: () => TreatmentsService.fetchDoctorsByTreatments(params),
		});
	}

	public static async fetchTreatmentInfo(params: TreatmentParams) {
		const response = await apiConfig.post("/treatment/getTreatment", params);
		return response.data;
	}

	public useFetchTreatmentInfo(params: TreatmentParams) {
		return useQuery({
			queryKey: ["treatment-info", params.treatment],
			queryFn: () => TreatmentsService.fetchTreatmentInfo(params),
		});
	}

	public static async fetchSymptomByThreatment(params: TreatmentParams) {
		const response = await apiConfig.get("/treatment/get", {
			params: { treatment: params.category },
		});

		return response.data;
	}

	public useFetchSymptomByThreatment(params: TreatmentParams) {
		return useQuery({
			queryKey: ["treatment-by-symptom", params],
			queryFn: () => TreatmentsService.fetchSymptomByThreatment(params),
		});
	}
}
