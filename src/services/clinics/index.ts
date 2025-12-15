/* eslint-disable react-hooks/rules-of-hooks */

import { useMutation, useQuery } from "@tanstack/react-query";
import type {
	ApiResponse,
	PaginatedResponse,
	PaginationParams,
} from "@/api-response";
import type { Clinic, IClinicSlug } from "@/types/clinic";
import { apiConfig } from "../axios";

interface IFetchClinicBySearchParams extends PaginationParams {
	search: string;
	partner: boolean;
}

export class ClinicsAPI {
	public static async fetchAllClinicsSlugs(): Promise<ApiResponse<IClinicSlug>> {
		const response = await apiConfig.get("/v2/clinic/getClinicSlugs");
		return response.data;
	}

	public useFetchClincsSlugs() {
		return useQuery<ApiResponse<IClinicSlug>>({
			queryFn: () => ClinicsAPI.fetchAllClinicsSlugs(),
			queryKey: ["clinics-slugs"],
			staleTime: 30 * 60 * 1000,
		});
	}

	public static async fetchClinicBySearch(
		params: IFetchClinicBySearchParams,
	): Promise<PaginatedResponse<Clinic>> {
		const response = await apiConfig.post("/v2/clinic/list", params);
		return response.data;
	}

	public useFetchClinicsBySearch() {
		return useMutation({
			mutationFn: (params: IFetchClinicBySearchParams) =>
				ClinicsAPI.fetchClinicBySearch(params, ),
			mutationKey: ["search-clinics"],
		});
	}
}
