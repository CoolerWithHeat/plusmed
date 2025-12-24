import { useMutation } from "@tanstack/react-query";
import type { AuthLoginStatusCodeEnum } from "@/enums/auth";
import { apiConfig } from "@/services/axios";
import type { UpdateDoctorParams } from "@/types/_authentificated/settings";
import type { UserInfo } from "@/types/auth-user";

export interface IUpdateAccount {
	status: number;
	message: string;
	data: UserInfo;
	statusName: AuthLoginStatusCodeEnum;
}

export class SettingsService {
	public static async updateAccount(
		data: Partial<UpdateDoctorParams>,
	): Promise<IUpdateAccount> {
		const response = await apiConfig.put("/doctor", data);
		return response.data;
	}

	public useUpdateDoctorProfile() {
		return useMutation({
			mutationKey: ["doctor-profile"],
			mutationFn: (params: Partial<UpdateDoctorParams>) =>
				SettingsService.updateAccount(params),
		});
	}
}
