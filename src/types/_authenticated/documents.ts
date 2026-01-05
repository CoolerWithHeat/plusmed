export interface IPatientDocument {
    patientDocumentId: number;
    fileUrl: string;
    imageThumbnailUrl: string | null;
    documentName: string;
};
