/* eslint-disable react-hooks/rules-of-hooks */

import { useQuery } from "@tanstack/react-query";
import { apiConfig } from "@/services/axios";
import type { IPatientsResponse } from "@/types/_authentificated/patient";

interface IGetMyPatientsParams {
	page?: string;
	offset?: string;
}

export class PatientsService {
	public static async getMyPatients(
		params: IGetMyPatientsParams,
	): Promise<IPatientsResponse> {
		const res = await apiConfig.get(`/doctor/appointments/byPatient`, {
			params,
		});
		return res.data;
	}

	public useFetchMyPatients(params: IGetMyPatientsParams) {
		return useQuery<IPatientsResponse>({
			queryKey: ["get-my-patients"],
			queryFn: () => PatientsService.getMyPatients(params),
		});
	}
}
