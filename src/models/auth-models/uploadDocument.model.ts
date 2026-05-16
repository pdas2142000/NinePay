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