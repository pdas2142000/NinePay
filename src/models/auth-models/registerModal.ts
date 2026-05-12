export interface UploadDocumentPayload {
    formData: FormData;
    documentType: string;
}

export interface UseUploadDocumentsProps {
    userId: string;
}

export interface UserDocumentsResponse {
    adminNotes: string | null;
    documents: UserDocument[];
}

export interface UserDocument {
    documentId: string;
    documentType: string;
    fileSizeBytes: number;
    kycId: string;
    mimeType: string;
    originalFilename: string;
    registrationStatus: string;
    sha256Checksum: string;
    uploadedAt: string;
}