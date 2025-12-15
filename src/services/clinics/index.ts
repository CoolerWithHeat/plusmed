/* eslint-disable react-hooks/rules-of-hooks */

import type {
	ApiResponse,
	PaginatedResponse,
	PaginationParams,
} from "@/api-response";
import type { Clinic, IClinicSlug } from "@/types/clinic";
import { useMutation, useQuery } from "@tanstack/react-query";
import { apiConfig } from "../axios";

interface IFetchClinicBySearchParams {
  search: string;
}

interface GetClinicFindOneParams {
  slug: string;
};


interface IFetchClinicBySearchParams extends PaginationParams {
	search: string;
	partner: boolean;
}

export class ClinicsAPI {
  public static async fetchAllClinicsSlugs(): Promise<
    ApiResponse<IClinicSlug>
  > {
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
    params: IFetchClinicBySearchParams
  ): Promise<PaginatedResponse<Clinic>> {
    const response = await apiConfig.post("/v2/clinic/list", params);
    return response.data;
  }

  public useFetchClinicsBySearch() {
    return useMutation({
      mutationFn: (params: IFetchClinicBySearchParams) =>
        ClinicsAPI.fetchClinicBySearch(params),
      mutationKey: ["search-clinics"],
    });
  }

  public static async getClinic(params: GetClinicFindOneParams): Promise<ApiResponse<Clinic>> {
    const response = await apiConfig.post(`v2/clinic/getClinic`, params);
    return response.data;
  }

  public useFetchClinicFindOne(params: GetClinicFindOneParams) {
    return useMutation({
      mutationKey: ["clinic-find-one", params],
      mutationFn: (params: GetClinicFindOneParams) =>
        ClinicsAPI.getClinic(params),
    });
  }
}
