/* eslint-disable react-hooks/rules-of-hooks */
import { useMutation, useQuery } from "@tanstack/react-query";
import type { ApiResponse } from "@/api-response";
import type { ISpecialities } from "@/types/specialities";
import type { Doctor } from "@/types/doctor";
import { apiConfig } from "../axios";

// API Parameter Interfaces
interface ISymptomParams {
  symptom: string;
}

interface IAlphabetParams {
  alphabet: string;
}

interface ISymptomParamsDoctorsByCategory {
  slugList: Array<string>;
  page: number;
  pageSize: number;
  name: string;
}

// API Response Interfaces
export interface AlphabetLetter {
  slug: string;
  label: string;
}

export interface SymptomLink {
  slug: string;
  label: string;
}

export interface SymptomsByLetter {
  letter: string;
  links: SymptomLink[];
}

export interface SymptomsListResponse {
  data: SymptomsByLetter[];
}

export interface SymptomInfo {
  slug: string;
  label: string;
  description?: string;
}

export interface SymptomCategory {
  slug: string;
  label: string;
}

export interface SymptomSlugInfo {
  slug: string;
  pageCount: number;
}

export interface DoctorsListResponse {
  doctorList: Doctor[];
  totalPages: number;
  currentPage: number;
  totalDoctors: number;
}

export class SymptomsService {
  // 1. GET ALPHABET LIST API
  // Purpose: Retrieve the list of all alphabet letters used to organize symptoms
  public static async getAlphabetList(): Promise<AlphabetLetter[]> {
    const response = await apiConfig.get<AlphabetLetter[]>(
      "/symptom/getAlphabetList"
    );
    return response?.data;
  }

  public useFetchAlphabetList() {
    return useQuery({
      queryKey: ["getAlphabetList"],
      queryFn: () => SymptomsService.getAlphabetList(),
      staleTime: 5 * 60 * 1000, // Cache for 5 minutes
    });
  }

  // 2. GET SYMPTOMS LIST API
  // Purpose: Retrieve complete list of all symptoms grouped by alphabet letters
  public static async fetchSymptomsList(): Promise<SymptomsListResponse> {
    const response = await apiConfig.get<SymptomsListResponse>("/symptom/list");
    return response?.data;
  }

  public useFetchSymptomsList() {
    return useQuery({
      queryKey: ["symptom-lists"],
      queryFn: () => SymptomsService.fetchSymptomsList(),
      staleTime: 5 * 60 * 1000,
    });
  }

  // 3. GET SYMPTOMS BY ALPHABET API
  // Purpose: Get all symptoms that start with a specific alphabet letter
  public static async fetchSymptomsByAlphabet(
    params: IAlphabetParams
  ): Promise<SymptomLink[]> {
    const response = await apiConfig.get<SymptomLink[]>(
      "/symptom/getAlphabet",
      {
        params,
      }
    );
    return response?.data;
  }

  public useFetchSymptomsByAlphabet(params: IAlphabetParams) {
    return useQuery({
      queryKey: ["symptoms-by-alphabet", params.alphabet],
      queryFn: () => SymptomsService.fetchSymptomsByAlphabet(params),
      enabled: !!params.alphabet,
      staleTime: 5 * 60 * 1000,
    });
  }

  // 4. GET CATEGORY BY SYMPTOM API
  // Purpose: Retrieve medical specialties/categories that treat a specific symptom
  public static async fetchCategoryBySymptom(
    params: ISymptomParams
  ): Promise<SymptomCategory[]> {
    const response = await apiConfig.get<SymptomCategory[]>("/symptom/get", {
      params,
    });
    return response?.data;
  }

  public useFetchCategoryBySymptom(params: ISymptomParams) {
    return useQuery({
      queryKey: ["symptom-categories", params.symptom],
      queryFn: () => SymptomsService.fetchCategoryBySymptom(params),
      enabled: !!params.symptom,
    });
  }

  // 5. GET DOCTORS BY CATEGORY API
  // Purpose: Retrieve list of doctors who can treat specific specialties, with pagination support
  public static async fetchDoctorsByCategory(
    params: ISymptomParamsDoctorsByCategory
  ): Promise<DoctorsListResponse> {
    const response = await apiConfig.post<any>(
      "/symptom/getDoctorList",
      params
    );

    // Handle nested data structure (response.data.data) or flat (response.data)
    const result = response.data?.data || response.data;

    return result;
  }

  public useFetchDoctorsByCategory() {
    return useMutation({
      mutationKey: ["get-symptom-doctors-by-category"],
      mutationFn: (params: ISymptomParamsDoctorsByCategory) =>
        SymptomsService.fetchDoctorsByCategory(params),
    });
  }

  // 6. GET SYMPTOM SLUG LIST API
  // Purpose: Retrieve list of all symptom slugs with page count information for Static Site Generation
  public static async fetchSymptomSlugList(): Promise<SymptomSlugInfo[]> {
    const response = await apiConfig.get<SymptomSlugInfo[]>(
      "/symptom/getSymptomSlugList"
    );
    return response?.data;
  }

  public useFetchSymptomSlugList() {
    return useQuery({
      queryKey: ["symptom-slug-list"],
      queryFn: () => SymptomsService.fetchSymptomSlugList(),
      staleTime: 10 * 60 * 1000, // Cache longer as this data rarely changes
    });
  }

  // 7. GET SYMPTOM INFO API
  // Purpose: Retrieve detailed information about a specific symptom
  public static async fetchSymptomInfo(
    params: ISymptomParams
  ): Promise<SymptomInfo> {
    const response = await apiConfig.get<SymptomInfo>(`/symptom/getSymptom`, {
      params,
    });
    return response?.data;
  }

  public useFetchSymptomInfo(params: ISymptomParams) {
    return useQuery({
      queryKey: ["symptom-info", params.symptom],
      queryFn: () => SymptomsService.fetchSymptomInfo(params),
      enabled: !!params.symptom,
    });
  }

  // Legacy method for backward compatibility
  public static async fetchSymptomDetailDoctors(
    params: Partial<ISymptomParamsDoctorsByCategory>
  ): Promise<ApiResponse<ISpecialities>> {
    const response = await apiConfig.post("/symptom/getDoctorList", params);
    return response?.data;
  }

  public useFetchSymptomDetails() {
    return useMutation({
      mutationKey: ["get-symptomp-doctors-by-category"],
      mutationFn: (params: Partial<ISymptomParamsDoctorsByCategory>) =>
        SymptomsService.fetchSymptomDetailDoctors(params),
    });
  }
}
