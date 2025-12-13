import { useMutation } from "@tanstack/react-query";
import type { GetDoctorsResponse } from "@/types/doctor";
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
}
