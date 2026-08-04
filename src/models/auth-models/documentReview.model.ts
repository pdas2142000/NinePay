/** React Imports */
import { ImageSourcePropType } from 'react-native';

export interface DocumentReviewProps {
    prevStep: () => void;
}

export type ModalType = 'review' | 'terms' | '';

export interface DocumentDataType {
    lable: string;
    image: ImageSourcePropType;
    reviewImage: ImageSourcePropType;
    documentId?: string;
    documentType: string;
}

export type UploadDocumentType = {
    fileName: string;
    documentId: string;
    documentType: string;
};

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

export interface UserDocumentsResponse {
    adminNotes: string | null;
    documents: UserDocument[];
}

export interface UserReviewResponse {
    active: boolean;
    activePackageId: string | null;
    aadhaarNumber: string;
    city: string;
    createdAt: string; // Or Date if you parse it
    declarationAccepted: boolean;
    displayId: string | null;
    email: string;
    fullAddress: string;
    fullName: string;
    gstin: string | null;
    kycId: string;
    kycStatus: 'SUBMITTED' | 'PENDING' | 'APPROVED' | 'REJECTED';
    onboardedBy: string | null;
    panNumber: string;
    phone: string;
    pincode: string;
    registrationStatus: string;
    role: 'RETAILER' | 'DISTRIBUTOR' | 'ADMIN';
    state: string;
    updatedAt: string;
    userId: string;
    dateOfBirth: string;
    gender: string;
    photo: string;
}

export interface extendedReviewData extends UserReviewResponse {
    fullName: string;
    phone: string;
    email: string;
}

export interface DeclarationResponse {
    userId: string;
    declarationAccepted: boolean;
    declarationAcceptedAt: string; // ISO Date
    registrationStatus: string;
}
