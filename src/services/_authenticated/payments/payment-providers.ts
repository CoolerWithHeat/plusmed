import { useMutation, useQuery } from "@tanstack/react-query";
import type { ApiResponse } from "@/api-response";
import { apiConfig } from "@/services/axios";

// Payment Provider Types
export type PaymentProviderType = "PAYME" | "CLICK" | "UZUM" | "VISA" | "ZOODPAY" | "COUPON";

export interface FillBalanceParams {
	providerType: PaymentProviderType;
	amount: number;
	callbackUrl: string;
	errorCallbackUrl: string;
}

// API returns data as the payment URL string directly
export type FillBalanceResponse = string;

export interface ProviderDetails {
	name: string;
	logo: string;
	minAmount: number;
	maxAmount: number;
	isActive: boolean;
	supportedCurrencies: string[];
}

export interface GetProviderDetailsResponse {
	providers: ProviderDetails[];
}

export interface CancelPaymentParams {
	transactionId: string;
}

export interface TransactionStatus {
	transactionId: string;
	status: "pending" | "success" | "failed" | "cancelled";
	amount: number;
	providerType: PaymentProviderType;
	createdAt: string;
	updatedAt: string;
}

/* eslint-disable react-hooks/rules-of-hooks */
export class PaymentProvidersService {
	public static async fillBalance(
		params: FillBalanceParams,
	): Promise<ApiResponse<FillBalanceResponse>> {
		const response = await apiConfig.post<ApiResponse<FillBalanceResponse>>(
			"/payme/fillBalance",
			params,
		);
		return response.data;
	}

	public useFillBalance() {
		return useMutation({
			mutationKey: ["fill-balance"],
			mutationFn: (params: FillBalanceParams) =>
				PaymentProvidersService.fillBalance(params),
		});
	}

	public static async getProviderDetails(): Promise<
		ApiResponse<GetProviderDetailsResponse>
	> {
		const response = await apiConfig.get<ApiResponse<GetProviderDetailsResponse>>(
			"/common/getProviderDetails",
		);
		return response.data;
	}

	public useGetProviderDetails() {
		return useQuery({
			queryKey: ["provider-details"],
			queryFn: () => PaymentProvidersService.getProviderDetails(),
			staleTime: 5 * 60 * 1000, // 5 minutes
		});
	}

	public static async cancelPayment(
		params: CancelPaymentParams,
	): Promise<ApiResponse<null>> {
		const response = await apiConfig.post<ApiResponse<null>>(
			"/accountant/cancelPayment",
			params,
		);
		return response.data;
	}

	public useCancelPayment() {
		return useMutation({
			mutationKey: ["cancel-payment"],
			mutationFn: (params: CancelPaymentParams) =>
				PaymentProvidersService.cancelPayment(params),
		});
	}

	public static async getTransactionStatus(
		transactionId: string,
	): Promise<ApiResponse<TransactionStatus>> {
		const response = await apiConfig.get<ApiResponse<TransactionStatus>>(
			`/common/getBalanceAndTransactions/${transactionId}`,
		);
		return response.data;
	}

	public useGetTransactionStatus(transactionId?: string) {
		return useQuery({
			queryKey: ["transaction-status", transactionId],
			queryFn: () =>
				PaymentProvidersService.getTransactionStatus(transactionId!),
			enabled: !!transactionId,
			refetchInterval: 5000, // Poll every 5 seconds for pending transactions
		});
	}

	public static async cancelPayForChat(
		sessionId: string,
	): Promise<ApiResponse<null>> {
		const response = await apiConfig.post<ApiResponse<null>>(
			"/payment/cancelPayForChat",
			{ sessionId },
		);
		return response.data;
	}

	public useCancelPayForChat() {
		return useMutation({
			mutationKey: ["cancel-pay-for-chat"],
			mutationFn: (sessionId: string) =>
				PaymentProvidersService.cancelPayForChat(sessionId),
		});
	}
}
