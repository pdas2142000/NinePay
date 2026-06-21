export interface UploadDocumentFormProps {
    nextStep: () => void;
    prevStep: () => void;
}

export interface UploadedFile {
    filename: string;
    size: number;
    mimeType: string;
};

export interface UseUploadDocumentsProps {
    userId: string;
}

export interface UploadDocumentPayload {
    formData: FormData;
    documentType: string;
}

export interface DocumentResponse {
    documentId: string;
    kycId: string;
    documentType: string;
    originalFilename: string;
    mimeType: string;
    fileSizeBytes: number;
    sha256Checksum: string;
    uploadedAt: string; // ISO Date
    registrationStatus: string;
}