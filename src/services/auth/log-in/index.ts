import { useMutation } from "@tanstack/react-query";
import { apiConfig } from "../../axios";

interface PatientLoginParams {
	mobileNumber: string;
}

interface LoginResponse {
	statusName: string;
	message?: string;
	status: string;
}

export class AuthService {
	public static async patientLogin(
		data: PatientLoginParams,
	): Promise<LoginResponse> {
		const url = "/v2/auth/login";
		const response = await apiConfig.post<LoginResponse>(url, data);
		return response.data;
	}

	public static async verifyOtp(data: any): Promise<any> {
		return await apiConfig.post("/v2/auth/verify-otp", data);
	}

	public useLogin() {
		return useMutation<LoginResponse, Error, PatientLoginParams>({
			mutationFn: (data: PatientLoginParams) => AuthService.patientLogin(data),
		});
	}
}
