import { useQuery } from "@tanstack/react-query";
import type { ApiResponse } from "@/api-response";
import type { ISpecialities } from "@/types/specialities";
import { apiConfig } from "../axios";

interface IGetTopSpecialitiesParams {
	platform: string;
}

export class SpecialitiesAPI {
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

	public static async fetchSpecialities(): Promise<ApiResponse<Array<ISpecialities>>> {
		const response = await apiConfig.get(`/doctor/getDoctorSpecialities`);
		return response.data;
	}

	public useGetDoctorSpecialities() {
	return useQuery({
			queryKey: ['doctor-specialities'],
			queryFn: () => SpecialitiesAPI.fetchSpecialities(),
		})
	}	
}
