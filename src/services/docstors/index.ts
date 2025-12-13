import { useMutation } from "@tanstack/react-query";
import { apiConfig } from "../axios";

interface IFetchDoctorsBySearchParams {
	date: string;
	experience: number;
	isOnline: boolean;
	maxFee: number;
	minFee: number;
	name: number;
	page: number;
	pageSize: number;
	rating: number;
	sort: number;
	speciality: string;
}

export class DoctorsAPI {
	public static async fetchDoctors(params: IFetchDoctorsBySearchParams) {
		const response = await apiConfig.post(`/common/searchDoctor`, params);
		return response.data;
	}

	public async useFetchDoctorsByFilter(params: IFetchDoctorsBySearchParams) {
		return useMutation({
			mutationFn: () => DoctorsAPI.fetchDoctors(params),
			mutationKey: ["doctors-get-all"],
		});
	}
}
