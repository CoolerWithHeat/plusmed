import { useMutation, useQuery } from "@tanstack/react-query";
import type { ApiResponse } from "@/api-response";
import type {
	CreatePrescriptionRequest,
	CreatePrescriptionResponse,
	EditPrescriptionRequest,
	EditPrescriptionResponse,
	IPrescription,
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
	): Promise<ApiResponse<IPrescription[]>> {
		const response = await apiConfig.get(
			"/doctor/getPrescriptionsCreatedByDoctor",
			{
				params: { ...params },
			},
		);

		return response.data;
	}

	public useGetDoctorPrescriptions(params: IPrescriptionParams) {
		return useQuery<ApiResponse<IPrescription[]>>({
			queryKey: ["doctor-prescription", params],
			queryFn: () => PrescriptionsApi.getDoctorPrescriptions(params),
		});
	}

	public static async getPatientPrescriptions(
		params: IPrescriptionParams,
	): Promise<ApiResponse<IPrescription[]>> {
		const response = await apiConfig.get("/common/getPatientPrescriptionList", {
			params: { ...params },
		});

		return response.data;
	}

	public useGetPatientPrescriptions(params: IPrescriptionParams) {
		return useQuery<ApiResponse<IPrescription[]>>({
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
		const response = await apiConfig.post("/doctor/createPrescription", data);
		return response.data;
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
		const response = await apiConfig.post(
			"/common/createDrugsPrescription2",
			data,
		);
		return response.data;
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
