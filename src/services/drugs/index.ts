/**
 * eslint-disable react-hooks/rules-of-hooks
 *
 * @format
 */

import { useMutation, useQuery } from "@tanstack/react-query";
import type { ApiResponse } from "@/api-response";
import type {
  Drug,
  DrugCategory,
  DrugInfoParams,
  DrugListParams,
  ProducerCompany,
  ProducerCountry,
} from "@/types/drugs";
import { apiConfig } from "../axios";

interface IGetNewDrugsParams {
  categorySlug?: string;
}

interface IGetDrugsByIngredientsParams {
  drugId: number;
}

interface IGetProducerCompaniesParams {
  countryName?: string;
}

export class DrugsAPI {
  public static async fetchDrugCategories(): Promise<
    ApiResponse<Array<DrugCategory>>
  > {
    const response = await apiConfig.get("/drug/getDrugCategories");
    return response.data;
  }

  public useGetDrugCategories() {
    return useQuery<ApiResponse<Array<DrugCategory>>>({
      queryKey: ["drug-categories"],
      queryFn: () => DrugsAPI.fetchDrugCategories(),
      staleTime: 30 * 60 * 1000,
    });
  }

  public static async fetchDrugsList(
    params: DrugListParams
  ): Promise<ApiResponse<Array<Drug>>> {
    const response = await apiConfig.post("/drug/seo-drug-list", params);
    return response.data;
  }

  public useFetchDrugsList(params: DrugListParams) {
    return useMutation<ApiResponse<Array<Drug>>>({
      mutationFn: () => DrugsAPI.fetchDrugsList(params),
      mutationKey: ["drugs-list", params],
    });
  }

  public static async fetchDrugIds(): Promise<ApiResponse<Array<string>>> {
    const response = await apiConfig.get("/drug/getDrugIds");
    return response.data;
  }

  public useGetDrugIds() {
    return useQuery<ApiResponse<Array<string>>>({
      queryKey: ["drug-ids"],
      queryFn: () => DrugsAPI.fetchDrugIds(),
      staleTime: 30 * 60 * 1000,
    });
  }

  public static async fetchDrugInfo(
    params: DrugInfoParams
  ): Promise<ApiResponse<Drug>> {
    const response = await apiConfig.post("/drug/seo-drug", params);
    return response.data;
  }

  public useFetchDrugInfo(params: DrugInfoParams) {
    return useMutation<ApiResponse<Drug>>({
      mutationFn: () => DrugsAPI.fetchDrugInfo(params),
      mutationKey: ["drug-info", params.slug],
    });
  }

  public static async fetchNewDrugs(
    params: IGetNewDrugsParams = {}
  ): Promise<ApiResponse<Array<Drug>>> {
    const categorySlug = params.categorySlug || "all";
    const response = await apiConfig.get(
      `/drug/getLastAddedDrugs?categorySlug=${categorySlug}`
    );
    return response.data;
  }

  public useGetNewDrugs(params: IGetNewDrugsParams = {}) {
    return useQuery<ApiResponse<Array<Drug>>>({
      queryKey: ["new-drugs", params.categorySlug],
      queryFn: () => DrugsAPI.fetchNewDrugs(params),
      staleTime: 5 * 60 * 1000, // 5 minutes
    });
  }

  public static async fetchDrugsByIngredients(
    params: IGetDrugsByIngredientsParams
  ): Promise<ApiResponse<Array<Drug>>> {
    const response = await apiConfig.get(
      `/drug/getDrugsByActiveIngredient?drugId=${params.drugId}`
    );
    return response.data;
  }

  public useGetDrugsByIngredients(params: IGetDrugsByIngredientsParams) {
    return useQuery<ApiResponse<Array<Drug>>>({
      queryKey: ["drugs-by-ingredients", params.drugId],
      queryFn: () => DrugsAPI.fetchDrugsByIngredients(params),
      enabled: !!params.drugId,
    });
  }

  public static async fetchProducerCountries(): Promise<
    ApiResponse<Array<ProducerCountry>>
  > {
    const response = await apiConfig.get("/drug/getDrugProducerCountries");
    return response.data;
  }

  public useGetProducerCountries() {
    return useQuery<ApiResponse<Array<ProducerCountry>>>({
      queryKey: ["producer-countries"],
      queryFn: () => DrugsAPI.fetchProducerCountries(),
      staleTime: 60 * 60 * 1000,
    });
  }

  public static async fetchProducerCompanies(
    params: IGetProducerCompaniesParams = {}
  ): Promise<ApiResponse<Array<ProducerCompany>>> {
    const url =
      params.countryName && params.countryName !== "default"
        ? `/drug/getDrugProducerCompaniesByCountry?countryName=${params.countryName}`
        : "/drug/getDrugProducerCompaniesByCountry";

    const response = await apiConfig.get(url);
    return response.data;
  }

  public useGetProducerCompanies(params: IGetProducerCompaniesParams = {}) {
    return useQuery<ApiResponse<Array<ProducerCompany>>>({
      queryKey: ["producer-companies", params.countryName],
      queryFn: () => DrugsAPI.fetchProducerCompanies(params),
      staleTime: 60 * 60 * 1000,
    });
  }
}
