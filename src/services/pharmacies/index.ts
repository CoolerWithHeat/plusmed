/* eslint-disable react-hooks/rules-of-hooks */

import type {
	PaginatedResponse,
} from "@/api-response";
import type { PharmacyLocation } from "@/types/pharmacies";
import { useMutation } from "@tanstack/react-query";
import { apiConfig } from "../axios";

interface IFetchPharmaciesBySearchParams {
	name: string;
	page: string | number;
	pageSize: string | number;
	regionSlug?: string;
}

export class PharmaciesAPI {
	public static async fetchPharmaciesBySearch(
		params: IFetchPharmaciesBySearchParams
	): Promise<PaginatedResponse<PharmacyLocation>> {
		const requestData = {
			name: params.name,
			page: Number(params.page),
			pageSize: Number(params.pageSize),
			regionSlug: params.regionSlug,
		};
		const response = await apiConfig.post("/v2/pharmacy/list", requestData);
		return response.data;
	}

	public useFetchPharmaciesBySearch() {
		return useMutation({
			mutationFn: (params: IFetchPharmaciesBySearchParams) =>
				PharmaciesAPI.fetchPharmaciesBySearch(params),
			mutationKey: ["search-pharmacies"],
		});
	}

	public static async getPharmacy(params: { slug: string }): Promise<{ data: PharmacyLocation }> {
        if (!params.slug) return Promise.reject("Slug is required");

		const response = await apiConfig.post("/v2/pharmacy/getPharmacy", params);
		return response.data;
	}

	public useFetchPharmacyFindOne(params: { slug: string }) {
		return useMutation({
			mutationKey: ["pharmacy-find-one", params],
			mutationFn: (params: { slug: string }) =>
				PharmaciesAPI.getPharmacy(params),
		});
	}
}
