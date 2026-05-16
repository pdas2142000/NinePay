export interface UploadDocumentFormProps {
    nextStep: () => void;
    prevStep: () => void;
}

export interface UploadedFile {
    filename: string;
    size: number;
    mimeType: string;
};