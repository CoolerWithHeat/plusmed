/* eslint-disable react-hooks/rules-of-hooks */
import { useMutation } from "@tanstack/react-query";
import { apiConfig } from "../../axios";

interface ILoginParams {
	mobileNumber: string;
}

interface LoginResponse {
	statusName: string;
	message?: string;
	status: string;
}

interface ICheckPhoneNumberRes {
	isPatient: boolean;
	isInvalidNumber: boolean;
	isRegistered: boolean;
}

type CheckPhoneNumberParams = Partial<ILoginParams>;

interface IVerifyOtpParams {
	mobileNumber: string;
	otp: string;
}

interface IVerifyOtpResponse {
	token: string;
	refreshToken?: string;
}

export class AuthService {
	public static async patientLogin(
		data: ILoginParams,
	): Promise<LoginResponse> {
		const url = "/v2/auth/login";
		const response = await apiConfig.post<LoginResponse>(url, data);
		return response.data;
	}

	public static async verifyOtp(data: IVerifyOtpParams): Promise<IVerifyOtpResponse> {
		const response = await apiConfig.post<IVerifyOtpResponse>("/v2/auth/verify-otp", data);
		return response.data;
	}

	public usePatientLogin() {
		return useMutation<LoginResponse, Error, ILoginParams>({
			mutationFn: (data: ILoginParams) => AuthService.patientLogin(data),
		});
	}

	public static async checkPhoneNumber(
		params: CheckPhoneNumberParams,
	): Promise<ICheckPhoneNumberRes> {
		const url = "/common/checkPhoneNumber";
		if (!params.mobileNumber) {
			throw new Error("Mobile number is required");
		}

		const response = await apiConfig.post<ICheckPhoneNumberRes>(url, params);
		return response.data;
	}

	public useCheckPhoneNumber() {
		return useMutation<ICheckPhoneNumberRes, Error, CheckPhoneNumberParams>({
			mutationFn: (params: CheckPhoneNumberParams) =>
				AuthService.checkPhoneNumber(params),
		});
	}

	public static async doctorLogin(params: ILoginParams) {
		const url = '/v2/auth/loginDoctor';
		const response = await apiConfig.post<LoginResponse>(url, params);
		return response.data;
	}

	public useDoctorLogin() {
		return useMutation<LoginResponse, Error, ILoginParams>({
			mutationFn: (data: ILoginParams) => AuthService.doctorLogin(data),
		});
	}
}
