/* eslint-disable react-hooks/rules-of-hooks */
import { useMutation } from "@tanstack/react-query";
import { apiConfig } from "@/services/axios";
import type {
	IPaymentHistoryResponse,
	IWithdrawalResponse,
} from "@/types/_authentificated/payments";

type IGetPaymentHistory = {
	page: string;
	size: string;
	type?: string;
	status?: string;
	dateRange?: string;
};

export class PaymentService {
	public static async getPayments(
		params: IGetPaymentHistory,
	): Promise<IPaymentHistoryResponse> {
		const res = await apiConfig.get(`/common/getBalanceAndTransactions`, {
			params: {
				offset: params.size,
				page: params.page,
				...(params.type && { type: params.type }),
				...(params.status && { status: params.status }),
				...(params.dateRange && { dateRange: params.dateRange }),
			},
		});
		return res.data;
	}

	public static async sendWithdrawalRequest(
		amount: number,
	): Promise<IWithdrawalResponse> {
		const res = await apiConfig.get(
			`/doctor/createDoctorWithdrawRequest?amount=${amount}`,
		);
		return res.data;
	}

	public useFetchPaymentHistory() {
		return useMutation({
			mutationKey: ["get-all-payments"],
			mutationFn: (params: IGetPaymentHistory) =>
				PaymentService.getPayments(params),
		});
	}

	public useWithdrawalRequest() {
		return useMutation({
			mutationKey: ["withdrawal-request"],
			mutationFn: (amount: number) => PaymentService.sendWithdrawalRequest(amount),
		});
	}
}
