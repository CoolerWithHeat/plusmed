import { useMutation } from "@tanstack/react-query";
import type { StatusCodeEnum } from "@/enums/status-code";
import { apiConfig } from "@/services/axios";
import type { UpdateUserChangeParams } from "@/types/_authentificated/settings";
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

export class SettingsService {
	public static async updateAccount(
		data: Partial<UpdateUserChangeParams>,
	): Promise<IUpdateAccount> {
		const response = await apiConfig.put("/doctor", data);
		return response.data;
	}

	public useUpdateDoctorProfile() {
		return useMutation({
			mutationKey: ["doctor-profile"],
			mutationFn: (params: Partial<UpdateUserChangeParams>) =>
				SettingsService.updateAccount(params),
		});
	}

	public static async changeLanguage({ language }: ICommonChangeLanguage) {
		const response = await apiConfig.post("/common/changeLanguage", { language });
		return response.data;
	}

	public useChangeLanguage() {
		return useMutation({
			mutationKey: ["change-language"],
			mutationFn: (params: ICommonChangeLanguage) =>
				SettingsService.changeLanguage(params),
		});
	}

	public static async updatePatientInfo(data: Partial<UpdateUserChangeParams>) {
		const response = await apiConfig.post("/patient/getOrUpdatePatientInformation", data);
		return response.data;
	}

	public useUpdatePatientInfo() {
		return useMutation({
			mutationKey: ['patient-info'],
			mutationFn: (params: Partial<UpdateUserChangeParams>) =>
				SettingsService.updatePatientInfo(params),
		})
	}
}
