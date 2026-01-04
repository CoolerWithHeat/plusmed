import type { ApiResponse } from "@/api-response";
import { apiConfig } from "@/services/axios";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

export interface DoctorAvailability {
	availableTimeSlots: string[];
}

export interface AddDoctorAvailabilityParams {
	availableDates: string[]; // Format: ["2026-01-04T21:00:00.000", "2026-01-04T16:00:00.000"]
}

export interface DeleteDoctorAvailabilityParams {
	availableDates: string[];
}

export class DoctorAvailabilityService {
	// Get doctor availability for a specific date (for admin/doctor to edit)
	public static async getDoctorAvailability(
		doctorId: string,
		date: string,
	): Promise<ApiResponse<DoctorAvailability>> {
		const response = await apiConfig.get<ApiResponse<DoctorAvailability>>(
			`/patient/availability?doctorId=${doctorId}&date=${date}`,
			{
				headers: {
					"Content-Type": "application/json",
				},
			},
		);
		return response.data;
	}

	// Get all doctor availability
	public static async getAllDoctorAvailability(
		doctorId: string,
	): Promise<ApiResponse<DoctorAvailability[]>> {
		const response = await apiConfig.get<ApiResponse<DoctorAvailability[]>>(
			`/doctor/availability?doctorId=${doctorId}`,
		);
		return response.data;
	}

	// Add doctor availability
	public static async addDoctorAvailability(
		params: AddDoctorAvailabilityParams,
	): Promise<ApiResponse<unknown>> {
		const response = await apiConfig.post<ApiResponse<unknown>>(
			"/doctor/availability",
			params,
		);
		return response.data;
	}

	// Delete doctor availability
	public static async deleteDoctorAvailability(
		params: DeleteDoctorAvailabilityParams,
	): Promise<ApiResponse<unknown>> {
		const response = await apiConfig.delete<ApiResponse<unknown>>(
			"/doctor/availability",
			{ data: params },
		);
		return response.data;
	}

	// Hooks
	public useGetDoctorAvailability(doctorId: string, date: string) {
		return useQuery({
			queryKey: ["doctor-availability-edit", doctorId, date],
			queryFn: () =>
				DoctorAvailabilityService.getDoctorAvailability(doctorId, date),
			enabled: !!doctorId && !!date,
		});
	}

	public useGetAllDoctorAvailability(doctorId: string) {
		return useQuery({
			queryKey: ["doctor-availability-all", doctorId],
			queryFn: () => DoctorAvailabilityService.getAllDoctorAvailability(doctorId),
			enabled: !!doctorId,
		});
	}

	public useAddDoctorAvailability() {
		const queryClient = useQueryClient();
		return useMutation({
			mutationKey: ["add-doctor-availability"],
			mutationFn: (params: AddDoctorAvailabilityParams) =>
				DoctorAvailabilityService.addDoctorAvailability(params),
			onSuccess: () => {
				queryClient.invalidateQueries({
					queryKey: ["doctor-availability-edit"],
				});
				queryClient.invalidateQueries({
					queryKey: ["doctor-availability-all"],
				});
				queryClient.invalidateQueries({ queryKey: ["doctor-availability"] });
			},
		});
	}

	public useDeleteDoctorAvailability() {
		const queryClient = useQueryClient();
		return useMutation({
			mutationKey: ["delete-doctor-availability"],
			mutationFn: (params: DeleteDoctorAvailabilityParams) =>
				DoctorAvailabilityService.deleteDoctorAvailability(params),
			onSuccess: () => {
				queryClient.invalidateQueries({
					queryKey: ["doctor-availability-edit"],
				});
				queryClient.invalidateQueries({
					queryKey: ["doctor-availability-all"],
				});
				queryClient.invalidateQueries({ queryKey: ["doctor-availability"] });
			},
		});
	}
}
