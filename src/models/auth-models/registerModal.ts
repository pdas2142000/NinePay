export interface UploadDocumentPayload {
    formData: FormData;
    documentType: string;
}

export interface UseUploadDocumentsProps {
    userId: string;
}
