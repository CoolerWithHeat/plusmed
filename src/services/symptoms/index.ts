import { useMutation, useQuery } from "@tanstack/react-query";
import { apiConfig } from "../axios";
import type { ApiResponse } from "@/api-response";

interface ISymptomParams {
  symptom: string;
}

interface ISymptomParamsDoctorsByCategory {
  slugList: Array<string>;
  page: string;
  pageSize: string;
  name: string;
}

interface ISymptomParamsDoctorsByCategoryResult {}

export class SymptomsService {
  // Получение алфавита
  public static async getAlphabetList() {
    const response = await apiConfig.get("/symptom/getAlphabetList");
    return response?.data;
  }

  public useFetchAlphabetList() {
    return useQuery({
      queryKey: ["getAlphabetList"],
      queryFn: () => SymptomsService.getAlphabetList(),
    });
  }

  // Получение всех симптомов
  public static async fetchSymptomsList() {
    const response = await apiConfig.get("/symptom/list");
    return response?.data;
  }

  public useFetchSymptomsList() {
    return useQuery({
      queryKey: ["symptom-lists"],
      queryFn: () => SymptomsService.fetchSymptomsList(),
    });
  }

  public static async fetchSymptomInfo(params: ISymptomParams) {
    const response = await apiConfig.get(`/symptom/getSymptom`, {
      params,
    });
    return response?.data;
  }

  //   Label
  public useFetchSymptomInfo(params: ISymptomParams) {
    return useQuery({
      queryKey: ["symptom-info"],
      queryFn: () => SymptomsService.fetchSymptomInfo(params),
    });
  }

  public static async fetchSymptomDetailDoctors(
    params: Partial<ISymptomParamsDoctorsByCategory>
  ): Promise<ApiResponse<ISymptomParamsDoctorsByCategory>> {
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
