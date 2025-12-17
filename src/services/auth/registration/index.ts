import { useMutation } from "@tanstack/react-query";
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

export class RegistrationAPI {
	public static async doctorRegistration(params: IDoctorRegistrationParams) {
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
