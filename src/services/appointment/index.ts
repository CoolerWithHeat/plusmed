import { useInfiniteQuery, useMutation } from "@tanstack/react-query";
import { apiConfig } from "../axios";

export interface IAppointmentParams {
	status?: string;
	page?: string;
	size?: string;
}

export interface IAppointmentFilterParams {
	page: number;
	pageSize: number;
	status?: string;
	date?: string;
	searchQuery?: string;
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

	public static async getFilteredAppointments(params: IAppointmentFilterParams) {
		let url = "/patient/total-appointment-list";

		// If status is provided and not 'all', use the status-specific endpoint
		if (params.status && params.status !== "all") {
			url = `/patient/appointment-list/${params.status}`;
		}

		const response = await apiConfig.get(url, {
			params: {
				page: params.page,
				offset: params.pageSize,
			},
		});

		return response?.data;
	}

	public useGetFilteredAppointmentsInfinite(
		filters: Omit<IAppointmentFilterParams, "page">,
	) {
		return useInfiniteQuery({
			queryKey: ["patient-appointments-infinite", filters],
			queryFn: ({ pageParam }) => {
				return AppointmentApi.getFilteredAppointments({
					...filters,
					page: pageParam,
				});
			},
			getNextPageParam: (lastPage, allPages) => {
				const currentPage = allPages.length;
				const totalPages: number = lastPage.totalPages || 1;

				if (currentPage < totalPages) {
					return currentPage + 1;
				}

				return null;
			},
			initialPageParam: 1,
		});
	}

	static async cancelAppointment(appointmentId: number) {
		const response = await apiConfig.post(`/patient/appointment/cancel/${appointmentId}`);
		return response?.data;
	}

	public useCancelAppointment() {
		return useMutation({
			mutationKey: ["cancel-appointment"],
			mutationFn: (appointmentId: number) =>
				AppointmentApi.cancelAppointment(appointmentId),
		});
	}
}
