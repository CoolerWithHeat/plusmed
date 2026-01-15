import { useMutation } from "@tanstack/react-query";
import type { ApiResponse } from "@/api-response";
import { apiConfig } from "@/services/axios";
import type { IFeedback } from "@/types/_authenticated/feedbacks";

interface IFetchPatientFeedbacks {
	size: string;
	page: string;
	isPublic?: boolean;
	rating?: number;
}

interface IFetchDoctorFeedbacks extends IFetchPatientFeedbacks {
	doctorId: number;
}

export class FeedbacksService {
	public static async fetchPatientFeedbacks(params: IFetchPatientFeedbacks): Promise<
		ApiResponse<{
			count: number;
			feedbacks: IFeedback[];
		}>
	> {
		const response = await apiConfig.post("/patient/getFeedbackQuestions", params);
		return response.data;
	}

	public static async fetchDoctorFeedbacks(params: IFetchDoctorFeedbacks): Promise<
		ApiResponse<{
			count: number;
			feedbacks: IFeedback[];
		}>
	> {
		const response = await apiConfig.post("/patient/getDoctorFeedbacks", params);
		return response.data;
	}

	public useFetchPatientFeedbacks() {
		return useMutation({
			mutationFn: (params: IFetchPatientFeedbacks) =>
				FeedbacksService.fetchPatientFeedbacks(params),
			mutationKey: ["patient-feedbacks"],
		});
	}

	public useFetchDoctorFeedbacks() {
		return useMutation({
			mutationFn: (params: IFetchDoctorFeedbacks) =>
				FeedbacksService.fetchDoctorFeedbacks(params),
			mutationKey: ["doctor-feedbacks"],
		});
	}
}
