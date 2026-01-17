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
	name?: string;
	message?: string;
	createdDate?: string;
	doctorList?: any[];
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

	public static async fetchAllDocument(params: DocumentsParams) {
		const response = await apiConfig.get("/patient/getDoctorDocumentList", {
			params: { page: params.page, size: params.size },
		});
		return response;
	}

	public static async fetchDoctorDocuments(): Promise<IDocumentResponse> {
		const response = await apiConfig.get("/doctor/getDoctorDocumentList");
		return response.data;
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


	public static async fetchPatientDocuments(params: {
		page?: string;
		size?: string;
		name?: string;
		memberId?: number;
	}): Promise<{
		totalPages: number;
		totalElements: number;
		patientDocuments: IPatientDocument[];
	}> {
		const response = await apiConfig.get("/patient/getPatientDocumentList", {
			params,
		});

		// Transform API response to match interface
		const apiData = response.data;
		const documents = (apiData.object || []).map((doc: any) => ({
			...doc,
			documentName: doc.name || doc.documentName,
		}));

		return {
			totalPages: apiData.totalPages || 0,
			totalElements: apiData.totalElements || 0,
			patientDocuments: documents,
		};
	}

	public static async getPatientDocument(
		document: Partial<IPatientDocument>,
	): Promise<any> {
		const response = await apiConfig.post(
			"/patient/getPatientDocument",
			document,
		);
		return response.data;
	}

	public static async uploadPatientDocument(data: {
		file: File;
		name: string;
		description?: string;
		fileType?: string;
		patientDocumentId?: number;
	}): Promise<any> {
		const formData = new FormData();
		formData.append("file", data.file);
		formData.append("name", data.name);
		if (data.description) formData.append("description", data.description);
		if (data.fileType) formData.append("fileType", data.fileType);
		if (data.patientDocumentId)
			formData.append("patientDocumentId", data.patientDocumentId.toString());

		const response = await apiConfig.post(
			"/patient/createAndUpdatePatientDocuments",
			formData,
			{
				headers: {
					"Content-Type": "multipart/form-data",
				},
			},
		);
		return response.data;
	}

	public static async updatePatientDocumentName(data: {
		patientDocumentId: number;
		name: string;
	}): Promise<any> {
		const formData = new FormData();
		formData.append("patientDocumentId", data.patientDocumentId.toString());
		formData.append("name", data.name);

		const response = await apiConfig.post(
			"/patient/createAndUpdatePatientDocuments",
			formData,
			{
				headers: {
					"Content-Type": "multipart/form-data",
				},
			},
		);
		return response.data;
	}

	public static async deleteDocument(documentId: number) {
		const response = await apiConfig.delete(
			`/common/deleteDocument/${documentId}`,
		);
		return response.data;
	}

	public static async shareDocument(params: DocumentsParams) {
		const response = await apiConfig.get("/patient/shareDocument", {
			params: { ...params },
		});
		return response.data;
	}

	public static async unShareDocument(params: IUnShareDocumentParams) {
		const res = await apiConfig.get(`/patient/unshareDocument`, { params });
		return res.data;
	}


	public useFetchAllDocumentsByDoctor(params: DocumentsParams) {
		return useQuery({
			queryKey: ["doctors-documents"],
			queryFn: () => DocumentsApi.fetchAllDocumentsByDoctor(params),
			enabled: !!params.doctor_id,
		});
	}

	public useFetchAllDocuments(params: DocumentsParams) {
		return useQuery({
			queryKey: ["all-documents", params],
			queryFn: () => DocumentsApi.fetchAllDocument(params),
		});
	}

	public useDoctorDocuments(enabled = true) {
		return useQuery({
			queryKey: ["doctor-documents"],
			queryFn: () => DocumentsApi.fetchDoctorDocuments(),
			enabled,
		});
	}

	public usePostDocument() {
		return useMutation({
			mutationKey: ["post_document"],
			mutationFn: ({ file, name }: { file: File; name: string }) =>
				DocumentsApi.postDocument(file, name),
		});
	}

	public useFetchPatientDocuments(params: {
		page?: string;
		size?: string;
		name?: string;
		memberId?: number;
		enabled?: boolean;
	}) {
		const { enabled = true, ...queryParams } = params;
		return useQuery({
			queryKey: ["patient-documents", queryParams],
			queryFn: () => DocumentsApi.fetchPatientDocuments(queryParams),
			enabled,
		});
	}

	public useGetPatientDocument() {
		return useMutation({
			mutationKey: ["get-patient-document"],
			mutationFn: (document: Partial<IPatientDocument>) =>
				DocumentsApi.getPatientDocument(document),
		});
	}

	public useUploadPatientDocument() {
		return useMutation({
			mutationKey: ["upload-patient-document"],
			mutationFn: (data: {
				file: File;
				name: string;
				description?: string;
				fileType?: string;
				patientDocumentId?: number;
			}) => DocumentsApi.uploadPatientDocument(data),
		});
	}

	public useUpdatePatientDocumentName() {
		return useMutation({
			mutationKey: ["update-patient-document-name"],
			mutationFn: (data: { patientDocumentId: number; name: string }) =>
				DocumentsApi.updatePatientDocumentName(data),
		});
	}

	public useDeleteDocument() {
		return useMutation({
			mutationKey: ["delete_document"],
			mutationFn: (documentId: number) =>
				DocumentsApi.deleteDocument(documentId),
		});
	}

	public useShareDocument() {
		return useMutation({
			mutationKey: ["share-document"],
			mutationFn: (params: DocumentsParams) =>
				DocumentsApi.shareDocument(params),
		});
	}

	public useGetUnShareDocument(params: IUnShareDocumentParams) {
		return useQuery({
			queryKey: ["get-unshare-document", params],
			queryFn: () => DocumentsApi.unShareDocument(params),
		});
	}
}
