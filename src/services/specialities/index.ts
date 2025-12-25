/* eslint-disable react-hooks/rules-of-hooks */
import { useQuery } from "@tanstack/react-query";
import type { ApiResponse } from "@/api-response";
import type { IDoctorSpecialities, ISpecialities } from "@/types/specialities";
import { apiConfig } from "../axios";

interface IGetTopSpecialitiesParams {
	platform: string;
}

export class SpecialitiesAPI {
	public static async fetchAllSpecialitities(): Promise<
		ApiResponse<Array<ISpecialities>>
	> {
		const response = await apiConfig.get("/v2/doctor/getDoctorSpecialities");
		return response.data;
	}

	public useGetAllSpecialities() {
		return useQuery<ApiResponse<Array<ISpecialities>>>({
			queryKey: ["all-specialities"],
			queryFn: () => SpecialitiesAPI.fetchAllSpecialitities(),
			staleTime: 30 * 60 * 1000,
		});
	}

	public static async fetchTopSpecialities(
		params: IGetTopSpecialitiesParams,
	): Promise<ApiResponse<Array<ISpecialities>>> {
		const response = await apiConfig.get(`/v2/doctor/getTopSpecialities`, {
			params,
		});
		return response.data;
	}

	public useGetTopSpecialities(params: IGetTopSpecialitiesParams) {
		return useQuery<ApiResponse<Array<ISpecialities>>>({
			queryFn: () => SpecialitiesAPI.fetchTopSpecialities(params),
			queryKey: ["top-specialities"],
			staleTime: 30 * 60 * 1000,
			enabled: !!params.platform,
		});
	}

	public static async fetchSpecialities(): Promise<
		ApiResponse<Array<IDoctorSpecialities>>
	> {
		const response = await apiConfig.get(`/doctor/getDoctorSpecialities`);
		return response.data;
	}

	public useGetDoctorSpecialities() {
		return useQuery<ApiResponse<Array<IDoctorSpecialities>>>({
			queryKey: ["doctor-specialities"],
			queryFn: () => SpecialitiesAPI.fetchSpecialities(),
		});
	}
}
