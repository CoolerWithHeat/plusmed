/* eslint-disable react-hooks/rules-of-hooks */

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import type { ApiResponse } from "@/api-response";
import { apiConfig } from "../axios";


export interface AddCardParams {
	cardNumber: string;
	expireDate: string;
	cardName: string;
	image: string;
	mfo: string;
	tranzit: string;
}

export interface AddCardResponse {
	id: number | string;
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
	id: number;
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
	id: number;
}

export interface AddInsuranceCardParams {
	series: string;
}

export interface CreditCard {
	id: number;
	cardNumber: string;
	cardName: string;
	expireDate: string;
	image: string;
	mfo: string;
	tranzit: string;
	isVerified: boolean;
}


export const creditCardsKeys = {
	all: ["credit-cards"] as const,
	list: () => [...creditCardsKeys.all, "list"] as const,
};


export class CreditCardsAPI {
	
	public static async addCard(
		data: AddCardParams
	): Promise<ApiResponse<AddCardResponse>> {
		const response = await apiConfig.post<ApiResponse<AddCardResponse>>(
			"/plasticCard/addCard",
			data
		);
		return response.data;
	}

	public useAddCard() {
		const queryClient = useQueryClient();
		return useMutation({
			mutationFn: (data: AddCardParams) => CreditCardsAPI.addCard(data),
			mutationKey: ["add-card"],
			onSuccess: (response) => {
				// If card is already verified, invalidate the cards list to show it immediately
				if (response?.data?.verify) {
					queryClient.invalidateQueries({ queryKey: creditCardsKeys.list() });
				}
			},
		});
	}

	
	public static async getVerificationCode(
		data: GetVerificationCodeParams
	): Promise<ApiResponse<null>> {
		const response = await apiConfig.post<ApiResponse<null>>(
			"/plasticCard/getCardVerificationCode",
			data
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
		data: VerifyCardParams
	): Promise<ApiResponse<VerifyCardResponse>> {
		const response = await apiConfig.post<ApiResponse<VerifyCardResponse>>(
			"/plasticCard/verifyCard",
			data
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
		data: AddInsuranceCardParams
	): Promise<ApiResponse<null>> {
		const response = await apiConfig.post<ApiResponse<null>>(
			"/discountCard/add/insurance",
			data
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

	
	public static async getCardsList(): Promise<ApiResponse<CreditCard[]>> {
		const response = await apiConfig.get<ApiResponse<CreditCard[]>>(
			"/plasticCard/list"
		);
		return response.data;
	}

	public useGetCardsList() {
		return useQuery({
			queryFn: () => CreditCardsAPI.getCardsList(),
			queryKey: creditCardsKeys.list(),
			staleTime: 5 * 60 * 1000, // 5 minutes
		});
	}
}
