import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import type { ApiResponse } from "@/api-response";
import { apiConfig } from "../axios";
import { getAuthToken } from "../../utils/token-service";

export interface AddCardParams {
	cardNumber: string;
	expireDate: string;
	cardName: string;
	image: string;
	mfo: string;
	tranzit: string;
}

export interface AddCardResponse {
	id: string;
	maskedPhoneNumber?: string;
	number?: string;
	expireDate?: string;
	verify?: boolean;
	active?: number;
	balance?: number;
	owner?: string;
	name?: string;
	image?: string;
	defaultCard?: number;
	cardType?: string;
}

export interface VerifyCardParams {
	id: string;
	code: string;
}

export interface VerifyCardResponse {
	number: string;
	expireDate: string;
	id: string;
	verify: boolean;
	active: number;
	balance: number;
	owner: string;
	name: string;
	image: string;
	defaultCard: number;
	cardType: string;
}

export interface GetVerificationCodeParams {
	id: string;
}

export interface AddInsuranceCardParams {
	series: string;
}

export interface EditCardParams {
	id: string | number;
	cardName: string;
	image: string;
}

export interface RemoveCardParams {
	id: string | number;
}

export interface CreditCard {
	id: string;
	number: string;
	expireDate?: string;
	verify: boolean;
	active: number;
	balance: number;
	owner: string;
	name: string;
	image: string;
	defaultCard: number;
	cardType: string;
	cardTypeImage?: string;
	removed: number;
	mfo?: string;
	tranzit?: string;
	isExpired?: boolean;
	bankName?: string;
	bankLogo?: string;
}

export const creditCardsKeys = {
	all: ["credit-cards"] as const,
	list: () => [...creditCardsKeys.all, "list"] as const,
};

export class CreditCardsAPI {
	public static async addCard(
		data: AddCardParams,
	): Promise<ApiResponse<AddCardResponse>> {
		const response = await apiConfig.post<ApiResponse<AddCardResponse>>(
			"/plasticCard/addCard",
			data,
		);
		return response.data;
	}

	public useAddCard() {
		const queryClient = useQueryClient();
		return useMutation({
			mutationFn: (data: AddCardParams) => CreditCardsAPI.addCard(data),
			mutationKey: ["add-card"],
			onSuccess: () => {
				queryClient.invalidateQueries({ queryKey: creditCardsKeys.list() });
			},
		});
	}

	public static async getVerificationCode(
		data: GetVerificationCodeParams,
	): Promise<ApiResponse<null>> {
		const response = await apiConfig.post<ApiResponse<null>>(
			"/plasticCard/getCardVerificationCode",
			data,
		);
		return response.data;
	}

	public useGetVerificationCode() {
		return useMutation({
			mutationFn: (data: GetVerificationCodeParams) =>
				CreditCardsAPI.getVerificationCode(data),
			mutationKey: ["get-verification-code"],
		});
	}

	public static async verifyCard(
		data: VerifyCardParams,
	): Promise<ApiResponse<VerifyCardResponse>> {
		const response = await apiConfig.post<ApiResponse<VerifyCardResponse>>(
			"/plasticCard/verifyCard",
			data,
		);
		return response.data;
	}

	public useVerifyCard() {
		const queryClient = useQueryClient();
		return useMutation({
			mutationFn: (data: VerifyCardParams) => CreditCardsAPI.verifyCard(data),
			mutationKey: ["verify-card"],
			onSuccess: () => {
				// Invalidate cards list to refetch and show the new card
				queryClient.invalidateQueries({ queryKey: creditCardsKeys.list() });
			},
		});
	}

	public static async addInsuranceCard(
		data: AddInsuranceCardParams,
	): Promise<ApiResponse<null>> {
		const response = await apiConfig.post<ApiResponse<null>>(
			"/discountCard/add/insurance",
			data,
		);
		return response.data;
	}

	public useAddInsuranceCard() {
		const queryClient = useQueryClient();
		return useMutation({
			mutationFn: (data: AddInsuranceCardParams) =>
				CreditCardsAPI.addInsuranceCard(data),
			mutationKey: ["add-insurance-card"],
			onSuccess: () => {
				queryClient.invalidateQueries({ queryKey: creditCardsKeys.list() });
			},
		});
	}

	public static async editCard(
		data: EditCardParams,
	): Promise<ApiResponse<null>> {
		const response = await apiConfig.post<ApiResponse<null>>(
			"/plasticCard/editCard",
			data,
		);
		return response.data;
	}

	public useEditCard() {
		const queryClient = useQueryClient();
		return useMutation({
			mutationFn: (data: EditCardParams) => CreditCardsAPI.editCard(data),
			mutationKey: ["edit-card"],
			onSuccess: () => {
				queryClient.invalidateQueries({ queryKey: creditCardsKeys.list() });
			},
		});
	}

	public static async removeCard(
		data: RemoveCardParams,
	): Promise<ApiResponse<null>> {
		const response = await apiConfig.post<ApiResponse<null>>(
			"/plasticCard/removeCard",
			data,
		);
		return response.data;
	}

	public useRemoveCard() {
		const queryClient = useQueryClient();
		return useMutation({
			mutationFn: (data: RemoveCardParams) => CreditCardsAPI.removeCard(data),
			mutationKey: ["remove-card"],
			onSuccess: () => {
				queryClient.invalidateQueries({ queryKey: creditCardsKeys.list() });
			},
		});
	}

	public static async getCardsList(): Promise<ApiResponse<CreditCard[]>> {
		const response =
			await apiConfig.get<ApiResponse<CreditCard[]>>("/plasticCard/list");
		return response.data;
	}

	public useGetCardsList() {
		return useQuery({
			queryFn: () => CreditCardsAPI.getCardsList(),
			queryKey: creditCardsKeys.list(),
			staleTime: 0, // Always fetch fresh data
			enabled: !!getAuthToken()
		});
	}
}
