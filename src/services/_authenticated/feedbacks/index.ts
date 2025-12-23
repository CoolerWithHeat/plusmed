import { useMutation } from "@tanstack/react-query";
import { apiConfig } from "@/services/axios";

interface IFetchFeedbacks {
	doctorId: string;
	size: string;
	page: string;
}

export class FeedbacksService {
	public async fetchFeedbacks(params: IFetchFeedbacks) {
		const response = await apiConfig.post("/patient/getDoctorFeedbacks", params);
		return response.data;
	}

	public useFetchPatientFeedbacks() {
		return useMutation({
			mutationFn: (params: IFetchFeedbacks) => this.fetchFeedbacks(params),
		});
	}
}
