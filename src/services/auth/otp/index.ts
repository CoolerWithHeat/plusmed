import { useMutation, useQuery } from "@tanstack/react-query";
import { apiConfig } from "@/services/axios";
import type { UserInfo } from "@/types/auth-user";

interface GetConfirmationOtp {
	number: string;
}

export interface IVerifyOtpParams {
	mobileNumber: string;
	otp?: string;
	recaptchaToken: string;
}

export interface VerifiedOtpResponse extends UserInfo {
	token?: string;
}

export interface IVerifyOtpResponse {
	data: VerifiedOtpResponse;
	message: string;
	statusName: string;
	status: number;
}

export class VerifyOtpService {
	public static async verifyOtp(
		data: IVerifyOtpParams,
	): Promise<IVerifyOtpResponse> {
		const url = "/common/otp_validation";

		const response = await apiConfig.post<IVerifyOtpResponse>(url, {
			...data,
			platform: "WEB",
		});

		return response.data;
	}

	public useVerifyOtp() {
		return useMutation({
			mutationFn: (data: IVerifyOtpParams) => VerifyOtpService.verifyOtp(data),
		});
	}

	public getConfirmaionOtp(params: GetConfirmationOtp) {
		const url = "/common/otp_validation";
		return apiConfig.get(`${url}`, { params });
	}

	public static async resetOtp(params: IVerifyOtpParams) {
		return apiConfig.post("/common/otpResend", params);
	}
	public useResetOtp() {
		return useMutation({
			mutationKey: ["reset-otp"],
			mutationFn: (params: IVerifyOtpParams) => VerifyOtpService.resetOtp(params),
		});
	}

	public static async GetConfirmCode(params: { number: string }) {
		const response = await apiConfig.get("/common/getOtp2", { params });
		return response.data;
	}

	public useGetConfirmCode(params: { number: string }) {
		return useQuery({
			queryKey: ["get-confirm-code", params],
			queryFn: () => VerifyOtpService.GetConfirmCode(params),
		});
	}
}
