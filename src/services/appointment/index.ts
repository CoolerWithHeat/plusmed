import { useMutation } from "@tanstack/react-query";
import { apiConfig } from "../axios";

export interface IAppointmentParams {
	status?: string;
	page?: string;
	size?: string;
}

export class AppointmentApi {
	public static async getPatientsAppointment(params: IAppointmentParams) {
		let url = "/patient/total-appointment-list";
		if (params.status) {
			url = `/patient/appointment-list/${params.status}`;
		}

		const response = await apiConfig.get(url, {
			params: { page: params.page, offset: params.size },
		});

		return response?.data;
	}

	public useGetPatientAppointment() {
		return useMutation({
			mutationKey: ["patient-appointment"],
			mutationFn: (params: IAppointmentParams) =>
				AppointmentApi.getPatientsAppointment(params),
		});
	}
}
