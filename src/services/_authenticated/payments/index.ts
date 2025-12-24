import { useQuery } from "@tanstack/react-query";
import { apiConfig } from "@/services/axios";

type IGetPaymentHistory = {
	offset: string;
	page: string;
};

export class PaymentService {
	public static async getPayments(params: IGetPaymentHistory) {
		const res = await apiConfig.get(`/common/getBalanceAndTransactions`, {
			params,
		});
		return res.data;
	}

	public useGetPayments(params: IGetPaymentHistory) {
		return useQuery({
			queryKey: ["get-all-peyments", params],
			queryFn: () => PaymentService.getPayments(params),
		});
	}
}
