import { useMutation, useQuery } from "@tanstack/react-query";
import type { ApiResponse } from "../../api-response";
import type { ClientFetcherEnum } from "../../enums/client-fetcher-type";
import type { UserInfo } from "../../types/auth-user";
import type { Doctor } from "../../types/doctor";
import { apiConfig } from "../axios";

interface AuthCheckRequest {
	platform: ClientFetcherEnum;
	userAgent: string;
}

interface RegisterPatientInformation {
	mobileNumber: string;
	fullName: string;
}

export class AuthCheck {
	public static async check(request: AuthCheckRequest) {
		const response = await apiConfig.post(`/agent/check`, request);
		const data = await response.data;
		return data;
	}

	public useCheck() {
		return useMutation({
			mutationKey: ["auth-check"],
			mutationFn: (params: AuthCheckRequest) => AuthCheck.check(params),
		});
	}

	public static async getDoctorProfile() {
		const response = await apiConfig.get(`/doctor`);
		const data = await response.data;
		return data;
	}

	public useGetDoctorProfile(isDoctor: boolean) {
		return useQuery<ApiResponse<Doctor>>({
			queryKey: ["doctor-profile"],
			queryFn: () => AuthCheck.getDoctorProfile(),
			staleTime: 1000 * 60 * 60,
			gcTime: 1000 * 60 * 60,
			enabled: isDoctor,
		});
	}

	public static async registerPatientInformation({
		mobileNumber,
		fullName,
	}: RegisterPatientInformation): Promise<ApiResponse<UserInfo>> {
		const res = await apiConfig?.post(`/v2/auth/loginOrRegistration`, {
			mobileNumber,
			fullName,
		});
		return res?.data;
	}

	public useRegistrationPatient() {
		return useMutation({
			mutationKey: ["register-patient"],
			mutationFn: (params: RegisterPatientInformation) =>
				AuthCheck.registerPatientInformation(params),
		});
	}
}
