import { useMutation, useQuery } from "@tanstack/react-query";
import type { ApiResponse, MyPrescription } from "@/api-response";
import type { IPrescription } from "@/types/_authenticated/patient";
import type {
	CreatePrescriptionRequest,
	CreatePrescriptionResponse,
	EditPrescriptionRequest,
	EditPrescriptionResponse,
} from "@/types/_authenticated/prescriptions";
import { apiConfig } from "../axios";

export interface IPrescriptionParams {
	page?: number;
	offset?: number;
	size?: number;
	name?: string;
}

export class PrescriptionsApi {
	public static async getDoctorPrescriptions(
		params: IPrescriptionParams,
	): Promise<MyPrescription<IPrescription[]>> {
		const response = await apiConfig.get(
			"/doctor/getPrescriptionsCreatedByDoctor",
			{
				params: { ...params },
			},
		);

		return response.data;
	}

	public useGetDoctorPrescriptions(params: IPrescriptionParams, isPatient?: boolean) {
		return useQuery<MyPrescription<IPrescription[]>>({
			queryKey: ["doctor-prescription", params],
			queryFn: () => PrescriptionsApi.getDoctorPrescriptions(params),
			enabled: !isPatient,
		});
	}

	public static async getPatientPrescriptions(
		params: IPrescriptionParams,
	): Promise<MyPrescription<IPrescription[]>> {
		const response = await apiConfig.get("/common/getPatientPrescriptionList", {
			params: { ...params },
		});

		return response.data;
	}

	public useGetPatientPrescriptions(params: IPrescriptionParams) {
		return useQuery<MyPrescription<IPrescription[]>>({
			queryKey: ["patient-prescription"],
			queryFn: () => PrescriptionsApi.getPatientPrescriptions(params),
		});
	}

	public static async getSearchedDrugs(params: IPrescriptionParams) {
		const response = await apiConfig.get("/drug/drug-search", {
			params: { ...params },
		});
		return response.data;
	}

	public useGetSearchedDrugs() {
		return useMutation({
			mutationKey: ["search-drugs"],
			mutationFn: (params: IPrescriptionParams) =>
				PrescriptionsApi.getSearchedDrugs(params),
		});
	}

	/**
	 * Creates a new prescription for a patient
	 */
	public static async createPrescription(
		data: CreatePrescriptionRequest,
	): Promise<ApiResponse<CreatePrescriptionResponse>> {
		console.log("=== createPrescription API Call ===");
		console.log("Request data:", data);
		console.log("Request data stringified:", JSON.stringify(data));
		console.log(
			"appointmentId:",
			data.appointmentId,
			"type:",
			typeof data.appointmentId,
		);
		console.log("patientId:", data.patientId, "type:", typeof data.patientId);
		console.log("plan:", data.plan, "type:", typeof data.plan);

		try {
			const response = await apiConfig.post("/doctor/createPrescription", data);
			console.log("=== createPrescription Success ===");
			console.log("Response data:", response.data);
			return response.data;
		} catch (error: any) {
			console.log("=== createPrescription Error ===");
			console.log("Error response data:", error.response?.data);
			console.log("Error config data sent:", error.config?.data);
			throw error;
		}
	}

	public useCreatePrescription() {
		return useMutation<
			ApiResponse<CreatePrescriptionResponse>,
			Error,
			CreatePrescriptionRequest
		>({
			mutationKey: ["create-prescription"],
			mutationFn: (data: CreatePrescriptionRequest) =>
				PrescriptionsApi.createPrescription(data),
		});
	}

	/**
	 * Edits an existing prescription by adding drug prescriptions
	 */
	public static async editPrescription(
		data: EditPrescriptionRequest,
	): Promise<ApiResponse<EditPrescriptionResponse>> {
		console.log("=== editPrescription API Call ===");
		console.log("Request data:", data);
		console.log("Request data stringified:", JSON.stringify(data, null, 2));
		console.log("drugPrescriptions:", data.drugPrescriptions);
		console.log("drugPrescriptions type:", typeof data.drugPrescriptions);

		try {
			const response = await apiConfig.post(
				"/common/createDrugsPrescription2",
				data,
			);
			console.log("=== editPrescription Success ===");
			console.log("Response data:", response.data);
			return response.data;
		} catch (error: any) {
			console.log("=== editPrescription Error ===");
			console.log("Error response data:", error.response?.data);
			console.log("Error config data sent:", error.config?.data);
			throw error;
		}
	}

	public useEditPrescription() {
		return useMutation<
			ApiResponse<EditPrescriptionResponse>,
			Error,
			EditPrescriptionRequest
		>({
			mutationKey: ["edit-prescription"],
			mutationFn: (data: EditPrescriptionRequest) =>
				PrescriptionsApi.editPrescription(data),
		});
	}
}
