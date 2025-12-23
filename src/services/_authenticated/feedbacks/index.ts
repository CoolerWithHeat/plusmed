import { useMutation } from "@tanstack/react-query";
import type { ApiResponse } from "@/api-response";
import { apiConfig } from "@/services/axios";
import type { IFeedback } from "@/types/_authentificated/feedbacks";

interface IFetchFeedbacks {
	doctorId: number;
	size: string;
	page: string;
	isPublic?: boolean;
	rating?: number;
}

export class FeedbacksService {
	public static async fetchFeedbacks(params: IFetchFeedbacks): Promise<
		ApiResponse<{
			count: 0;
			feedbacks: IFeedback[];
		}>
	> {
		const response = await apiConfig.post("/patient/getDoctorFeedbacks", params);
		return response.data;
	}

	public useFetchPatientFeedbacks() {
		return useMutation({
			mutationFn: (params: IFetchFeedbacks) =>
				FeedbacksService.fetchFeedbacks(params),
			mutationKey: ["patient-feedbacks"],
		});
	}
}
