import { useMutation } from "@tanstack/react-query";
import type { StatusCodeEnum } from "@/enums/status-code";
import { apiConfig } from "@/services/axios";
import type {
	IVitals,
	UpdateUserChangeParams,
} from "@/types/_authenticated/settings";
import type { UserInfo } from "@/types/auth-user";

export interface IUpdateAccount {
	status: number;
	message: string;
	data: UserInfo;
	statusName: StatusCodeEnum;
}

export interface ICommonChangeLanguage {
	language: string;
}

export interface IChangePasswordParams {
	password: string;
	otp: string;
	mobileNumber: string;
}

export interface IForgetPasswordParams {
	mobileNumber: string;
}

export class SettingsService {
	public static async UploadProfile(file: File) {
		const formData = new FormData();
		formData.append("imageFile", file);

		const response = await apiConfig.post("/common/uploadPhoto", formData, {
			headers: {
				"Content-Type": "multipart/form-data",
			},
		});

		return response.data;
	}

	public useUploadProfile() {
		return useMutation({
			mutationKey: ["upload-profile"],
			mutationFn: (file: File) => SettingsService.UploadProfile(file),
		});
	}

	public static async updateAccount(
		data: Partial<UpdateUserChangeParams & { vitals: IVitals }>,
	) {
		const response = await apiConfig.put("/doctor", data);
		return response.data;
	}

	public useUpdateDoctorProfile() {
		return useMutation({
			mutationKey: ["doctor-profile"],
			mutationFn: (
				params: Partial<UpdateUserChangeParams & { vitals: IVitals }>,
			) => SettingsService.updateAccount(params),
		});
	}

	public static async changeLanguage({ language }: ICommonChangeLanguage) {
		const response = await apiConfig.post(
			`/common/changeLanguage?language=${language}`,
			{},
		);
		return response.data;
	}

	public useChangeLanguage() {
		return useMutation({
			mutationKey: ["change-language"],
			mutationFn: (params: ICommonChangeLanguage) =>
				SettingsService.changeLanguage(params),
		});
	}

	public static async updatePatientInfo(
		data?: Partial<UpdateUserChangeParams & { vitals?: IVitals }>,
	) {
		const response = await apiConfig.post(
			"/patient/getOrUpdatePatientInformation",
			data,
		);
		return response.data;
	}

	public useUpdatePatientInfo() {
		return useMutation({
			mutationKey: ["patient-info"],
			mutationFn: (
				params: Partial<UpdateUserChangeParams & { vitals: IVitals }>,
			) => SettingsService.updatePatientInfo(params),
		});
	}

	public static async changePassword(paras: IChangePasswordParams) {
		const response = await apiConfig.post("/common/changePassword", paras);
		return response.data;
	}

	public useChangePassword() {
		return useMutation({
			mutationKey: ["change-password"],
			mutationFn: (params: IChangePasswordParams) =>
				SettingsService.changePassword(params),
		});
	}

	public static async forgetPassword(params: IForgetPasswordParams) {
		const response = await apiConfig.post("/common/forgetPassword", params);
		return response.data;
	}

	public useForgetPassword() {
		return useMutation({
			mutationKey: ["forget-password"],
			mutationFn: (params: IForgetPasswordParams) =>
				SettingsService.forgetPassword(params),
		});
	}

	// Get vitals list
	public static async getVitalList() {
		const response = await apiConfig.get("/patient/getVitalList");
		return response.data;
	}

	public useGetVitalList() {
		return useMutation({
			mutationKey: ["get-vital-list"],
			mutationFn: () => SettingsService.getVitalList(),
		});
	}

	// Get patient vitals
	public static async getVitals(memberId?: number) {
		const params = memberId ? { memberId } : {};
		const response = await apiConfig.get("/patient/getVitals", { params });
		return response.data;
	}

	public useGetVitals() {
		return useMutation({
			mutationKey: ["get-vitals"],
			mutationFn: (memberId?: number) => SettingsService.getVitals(memberId),
		});
	}
}
