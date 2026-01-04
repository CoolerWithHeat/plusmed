import type { ApiResponse } from "@/api-response";
import { apiConfig } from "@/services/axios";
import { useMutation } from "@tanstack/react-query";

export interface BookAppointmentParams {
	doctorId: number;
	appointmentDateTime: string; // Format: "2025-01-04T16:30:08.000"
	reason: string;
	cardId: string;
	tariffId: number;
	appointmentMinute: number;
}

export interface BookAppointmentResponse {
	appointmentId: number;
	status: string;
	message: string;
}

export class AppointmentBookingService {
	public static async bookAppointment(
		params: BookAppointmentParams,
	): Promise<ApiResponse<BookAppointmentResponse>> {
		const response = await apiConfig.post<ApiResponse<BookAppointmentResponse>>(
			"/patient/appointment",
			params,
		);
		return response.data;
	}

	public useBookAppointment() {
		return useMutation({
			mutationKey: ["book-appointment"],
			mutationFn: (params: BookAppointmentParams) =>
				AppointmentBookingService.bookAppointment(params),
		});
	}
}
