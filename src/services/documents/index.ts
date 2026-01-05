import { useMutation, useQuery } from "@tanstack/react-query";
import { apiConfig } from "../axios";

export interface DocumentsParams {
	doctor_id?: number;
	page?: string;
	size?: string;
	documentId?: number;
	doctorId?: number;
}

export interface IPostDocumentParams {
	documentName: string;
	file: File;
}

export interface IDocument {
	description?: string;
	doctorDocumentId?: number;
	documentName?: string;
	fileUrl?: string;
	imageThumbnailUrl?: string;
	message?: string;
}

export interface IPatientDocument {
	description?: string;
	patientDocumentId?: number;
	fileUrl?: string;
	imageThumbnailUrl?: string;
	documentName?: string;
	message?: string;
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

interface IUnShareDocumentParams {
	documentId: string;
	doctorId: string;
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

	public static async postDocument(file: File, name: string) {
		const formData = new FormData();
		formData.append("file", file);
		formData.append("documentName", name);

		const res = await apiConfig.post(
			"/doctor/createAndUpdateDoctorDocuments",
			formData,
		);

		return res.data;
	}

	public usePostDocument() {
		return useMutation({
			mutationKey: ["post_document"],
			mutationFn: ({ file, name }: { file: File; name: string }) =>
				DocumentsApi.postDocument(file, name),
		});
	}

	public static async deleteDocument(documentId: number) {
		const response = await apiConfig.delete(
			`/common/deleteDocument/${documentId}`,
		);

		return response.data;
	}

	public useDeleteDocument() {
		return useMutation({
			mutationKey: ["delete_document"],
			mutationFn: (documentId: number) => DocumentsApi.deleteDocument(documentId),
		});
	}

	public static async shareDocument(params: DocumentsParams) {
		const response = await apiConfig.get("/patient/shareDocument", {
			params: { ...params },
		});

		return response.data;
	}

	public useShareDocument() {
		return useMutation({
			mutationKey: ["share-document"],
			mutationFn: (params: DocumentsParams) => DocumentsApi.shareDocument(params),
		});
	}

	public static async unShareDocument(params: IUnShareDocumentParams) {
		const res = await apiConfig.get(`/patient/unshareDocument`, { params });

		return res.data;
	}

	public useGetUnShareDocument(params: IUnShareDocumentParams) {
		return useQuery({
			queryKey: ["get-unshare-document", params],
			queryFn: () => DocumentsApi.unShareDocument(params),
		});
	}
}
