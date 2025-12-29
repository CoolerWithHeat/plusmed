/* eslint-disable react-hooks/rules-of-hooks */
import { useMutation, useQuery } from "@tanstack/react-query";
import type { ApiResponse } from "@/api-response";
import type { IPrescription } from "@/types/_authentificated/prescriptions";
import { apiConfig } from "../axios";

export interface IPrescriptionParams {
	page?: string;
	offset?: string;
	size?: string;
	name?: string;
}

export interface ICreatePrescrioptionParams {
	appointmentId: number;
	patientId: number;
	plan: string;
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

		console.log("Doctor Prescriptions Response:", response.data);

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
			mutationKey: ["search-drgus"],
			mutationFn: (params: IPrescriptionParams) =>
				PrescriptionsApi.getSearchedDrugs(params),
		});
	}

	public static async createPrescription(params: IPrescriptionParams) {
		const response = await apiConfig.post("/doctor/createPrescription", params);
		return response.data;
	}

	public useCreatePrescription(params: IPrescriptionParams) {
		return useQuery({
			queryKey: ["create-prescription-plan", params],
			queryFn: () => PrescriptionsApi.createPrescription(params),
		});
	}
}
