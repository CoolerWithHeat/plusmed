import { useMutation } from "@tanstack/react-query";
import { apiConfig } from "@/services/axios";
import type { UpdateDoctorParams } from "@/types/_authentificated/settings";

export class SettingsService {
	public static async updateAccount(
		data: Partial<UpdateDoctorParams>,
	): Promise<any> {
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
