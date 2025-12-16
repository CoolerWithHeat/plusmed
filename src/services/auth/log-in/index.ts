import { useMutation } from "@tanstack/react-query";
import { apiConfig } from "../../axios";

interface PatientLoginParams {
	mobileNumber: string;
}

export class AuthService {
	public static async patientLogin(data: PatientLoginParams) {
		const url = "/v2/auth/login";
		return await apiConfig.post(url, data);
	}

	public static async verifyOtp(data: any) {
		return await apiConfig.post("/v2/auth/verify-otp", data);
	}

	public useLogin() {
		return useMutation({
			mutationFn: (data: PatientLoginParams) => AuthService.patientLogin(data),
		});
	}
}
