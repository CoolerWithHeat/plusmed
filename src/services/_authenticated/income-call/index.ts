import { useMutation } from "@tanstack/react-query";
import { apiConfig } from "../../axios";

interface isReadyToCallParams {
	doctorId: number;
}

export class IncomeCallService {
	public static async isReadyToCall(params: isReadyToCallParams) {
		const res = await apiConfig.post(`/readyToCall`, params);
		return res.data;
	}

	public useIsReadyToCall() {
		return useMutation({
			mutationFn: (params: isReadyToCallParams) =>
				IncomeCallService.isReadyToCall(params),
			mutationKey: ["is-ready-to-call"],
		});
	}
}
