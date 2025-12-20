import { useMutation } from "@tanstack/react-query";
import type { ApiResponse } from "@/api-response";
import { apiConfig } from "@/services/axios";

interface IDoctorRegistrationParams {
	mobileNumber: string;
	fullName: string;
	dob: string;
	gender: number;
	speciality: Array<string>;
	password: string;
	fee: number;
	experience: number;
	activityType: "Councellor";
}

interface IDoctorRegistrationResponse {
	message: string;
	mobileNumber: number;
	isOTPVerified: boolean;
}

export class RegistrationAPI {
	// doctor register fetcher
	public static async doctorRegistration(
		params: IDoctorRegistrationParams,
	): Promise<ApiResponse<IDoctorRegistrationResponse>> {
		const response = await apiConfig.post("/doctor/registration", params);
		return response.data;
	}

	public useRegistration() {
		return useMutation({
			mutationFn: (params: IDoctorRegistrationParams) =>
				RegistrationAPI.doctorRegistration(params),
		});
	}

}
