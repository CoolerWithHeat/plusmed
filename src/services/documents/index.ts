import { useMutation, useQuery } from "@tanstack/react-query";
import { apiConfig } from "../axios";

export interface DocumentsParams {
	doctor_id?: number;
	page?: string;
	size?: string;
}

export interface IPostDocumentParams {
	documentName: string;
	file: File;
}

export interface IDocument {
	description: string;
	doctorDocumentId: number;
	documentName: string;
	fileUrl: string;
	imageThumbnailUrl: string;
	message: string;
}

export interface IDocumentsCatchingResponse {
	documents: Array<IDocument> | [];
	total: number;
}

export interface IDocumentResponse {
	status: number;
	message: string;
	statusName: string;
	data: Array<IDocument>;
}

export class DocumentsApi {
	public static async fetchAllDocumentsByDoctor(
		params: DocumentsParams,
	): Promise<IDocumentsCatchingResponse> {
		const {
			data: { doctorDocumentRequestList },
		} = await apiConfig.post(`/patient/getDoctorProfile`, params);

		return {
			documents: doctorDocumentRequestList,
			total: doctorDocumentRequestList.length,
		};
	}

	public useFetchAllDocumentsByDoctor(params: DocumentsParams) {
		return useQuery({
			queryKey: ["doctors-documents"],
			queryFn: () => DocumentsApi.fetchAllDocumentsByDoctor(params),
			enabled: !!params.doctor_id,
		});
	}

	public static async fetchAllDocument(params: DocumentsParams) {
		const response = await apiConfig.get("/patient/getDoctorDocumentList", {
			params: { page: params.page, size: params.size },
		});
		return response;
	}

	public useFetchAllDocuments(params: DocumentsParams) {
		return useQuery({
			queryKey: ["all-documents", params],
			queryFn: () => DocumentsApi.fetchAllDocument(params),
		});
	}

	public static async fetchDoctorDocuments(): Promise<IDocumentResponse> {
		const response = await apiConfig.get("/doctor/getDoctorDocumentList");
		return response.data;
	}

	public useDoctorDocuments() {
		return useQuery({
			queryKey: ["doctor-documents"],
			queryFn: () => DocumentsApi.fetchDoctorDocuments(),
		});
	}

	public static async postDocument(params: IPostDocumentParams) {
		const response = await apiConfig.post(
			"/doctor/createAndUpdateDoctorDocuments",
			params,
			{
				headers: {
					"Content-Type": "multipart/form-data",
				},
			},
		);

		return response.data;
	}

	public usePostDocument() {
		return useMutation({
			mutationKey: ["post_document"],
			mutationFn: (params: IPostDocumentParams) =>
				DocumentsApi.postDocument(params),
		});
	}
}
