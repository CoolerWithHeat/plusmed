import { useInfiniteQuery, useMutation, useQuery } from "@tanstack/react-query";
import { apiConfig } from "@/services/axios";
import type { IAppointment } from "@/types/_authenticated/appointment";

interface IAppointmentParams {
	status: string;
	page: string;
	pageSize: string;
}

interface IInfiniteQueryParams {
	queryKey: [string, number, string];
	pageParam?: number;
}

export class AppointmentsService {
	private static readonly APPOINTMENT_LIST_URL = "/doctor/appointment-list";
	private static readonly PATIENT_APPOINTMENTS_URL =
		"/doctor/getAppointmentsByPatient";

	// Static method for regular pagination
	public static async fetchAppointments(params: IAppointmentParams): Promise<{
		success: boolean;
		message?: string;
		timestamp?: string;
		statusName?: string;
		totalPages?: number;
		totalSize?: number;
		appointmentResponses: Array<IAppointment>;
	}> {
		const { status, page, pageSize } = params;

		const url = `${AppointmentsService.APPOINTMENT_LIST_URL}/${status}`;

		const response = await apiConfig.get(url, {
			params: {
				page,
				offset: pageSize,
			},
		});

		return response.data;
	}

	// Method for infinite query (your getDoctorAppointments logic)
	public static async getDoctorAppointments({
		queryKey,
		pageParam = 1,
	}: IInfiniteQueryParams) {
		const [_, pageSize, status] = queryKey;

		const url =
			status === "all"
				? `${AppointmentsService.APPOINTMENT_LIST_URL}?page=${pageParam}&offset=${pageSize}`
				: `${AppointmentsService.APPOINTMENT_LIST_URL}/${status}?page=${pageParam}&offset=${pageSize}`;

		const response = await apiConfig.get(url);
		const data = response.data;

		return data;
	}

	// Hook for regular pagination
	public useFetchAppointments(params: IAppointmentParams) {
		return useQuery<{
			success: boolean;
			message?: string;
			timestamp?: string;
			statusName?: string;
			totalPages?: number;
			totalSize?: number;
			appointmentResponses: Array<IAppointment>;
		}>({
			queryKey: ["appointments", params],
			queryFn: () => AppointmentsService.fetchAppointments(params),
		});
	}

	// Hook for infinite scrolling
	public useInfiniteAppointments(pageSize: number, status: string) {
		return useInfiniteQuery({
			queryKey: ["appointments-infinite", pageSize, status],
			queryFn: ({ queryKey, pageParam = 1 }) =>
				AppointmentsService.getDoctorAppointments({
					queryKey: queryKey as [string, number, string],
					pageParam,
				}),
			getNextPageParam: (lastPage, allPages) => {
				// Adjust this logic based on your API's pagination structure
				const totalItems = lastPage?.total || 0;
				const loadedItems = allPages.length * pageSize;
				return loadedItems < totalItems ? allPages.length + 1 : undefined;
			},
			initialPageParam: 1,
		});
	}

	// Add this new method for patient-specific appointments
	public static async fetchPatientAppointments(patientId: number): Promise<{
		success: boolean;
		message?: string;
		timestamp?: string;
		statusName?: string;
		totalPages?: number;
		totalSize?: number;
		appointmentResponses: Array<IAppointment>;
	}> {
		const response = await apiConfig.get(
			`${AppointmentsService.PATIENT_APPOINTMENTS_URL}?patientId=${patientId}`,
		);

		return response.data;
	}

	// Hook for patient appointments
	public usePatientAppointments(patientId: number) {
		return useQuery<{
			success: boolean;
			message?: string;
			timestamp?: string;
			statusName?: string;
			totalPages?: number;
			totalSize?: number;
			appointmentResponses: Array<IAppointment>;
		}>({
			queryKey: ["patient-appointments", patientId],
			queryFn: () => AppointmentsService.fetchPatientAppointments(patientId),
			enabled: !!patientId,
		});
	}

	// Approve appointment (doctor)
	public static async approveAppointment(appointmentId: number) {
		const response = await apiConfig.get(
			`/doctor/appointment/${appointmentId}?status=APPROVED`,
		);
		return response.data;
	}

	// Reject appointment (doctor)
	public static async rejectAppointment(appointmentId: number) {
		const response = await apiConfig.get(
			`/doctor/appointment/${appointmentId}?status=REJECTED`,
		);
		return response.data;
	}

	// Hook for approve appointment
	public useApproveAppointment() {
		return useMutation({
			mutationKey: ["approve-appointment"],
			mutationFn: (appointmentId: number) =>
				AppointmentsService.approveAppointment(appointmentId),
		});
	}

	// Hook for reject appointment
	public useRejectAppointment() {
		return useMutation({
			mutationKey: ["reject-appointment"],
			mutationFn: (appointmentId: number) =>
				AppointmentsService.rejectAppointment(appointmentId),
		});
	}
}
