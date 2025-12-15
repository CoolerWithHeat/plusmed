/* eslint-disable react-hooks/rules-of-hooks */
import { useMutation, useQuery } from "@tanstack/react-query";
import type { ApiResponse } from "@/api-response";
import type { Doctor, GetDoctorsResponse } from "@/types/doctor";
import { apiConfig } from "../axios";

interface IFetchDoctorsBySearchParams {
	date: string;
	experience: number;
	isOnline: boolean | null;
	maxFee: number | null;
	minFee: number | null;
	name: string;
	page: number;
	pageSize: number;
	rating: number;
	sort: number;
	speciality: Array<string>;
}

interface IFetchDoctorsFindOne {
	id: string;
	date: string;
}

export class DoctorsAPI {
	public static async fetchDoctors(
		params: Partial<IFetchDoctorsBySearchParams>,
	): Promise<GetDoctorsResponse> {
		const response = await apiConfig.post(`/common/searchDoctor`, params);
		return response.data;
	}

	public useFetchDoctorsByFilter() {
		return useMutation({
			mutationKey: ["doctors-get-all"],
			mutationFn: (params: Partial<IFetchDoctorsBySearchParams>) =>
				DoctorsAPI.fetchDoctors(params),
		});
	}

	public static async getDoctorInfo(
		params: IFetchDoctorsFindOne,
	): Promise<ApiResponse<Doctor>> {
		const response = await apiConfig.get(`/common/getDoctor`, { params });
		return response.data;
	}

	public useFetchDoctorInfo(params: IFetchDoctorsFindOne) {
		return useQuery<ApiResponse<Doctor>>({
			queryKey: ["doctor-info", params],
			enabled: !!params.id,
			queryFn: () => DoctorsAPI.getDoctorInfo(params),
		});
	}
}
