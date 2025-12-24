import { useMutation } from "@tanstack/react-query";
import { apiConfig } from "../axios";

export interface DoctorDocumentsParams {
    // token: string,
    patientId: number
}

export class DocumentsApi {
    public static async fetchAllDocumentsByDoctor(params: DoctorDocumentsParams) {
        const response = await apiConfig.post("/doctor/getPatientProfile", params);
		return response.data;
    }

    public useFetchAllDocumentsByDoctor() {
        return useMutation({
            mutationFn: (params: DoctorDocumentsParams) => DocumentsApi.fetchAllDocumentsByDoctor(params),
            mutationKey: ["doctors-documents"],
        })
    }
}