// export interface UploadDocumentPayload {
//     formData: FormData;
//     documentType: string;
// }

// /**
//  * upload documents props
//  */
// export interface UseUploadDocumentsProps {
//     userId: string;
// }

// /**
//  * get user documents response
//  */
// export interface UserDocumentsResponse {
//     adminNotes: string | null;
//     documents: UserDocument[];
// }

// export interface UserDocument {
//     documentId: string;
//     documentType: string;
//     fileSizeBytes: number;
//     kycId: string;
//     mimeType: string;
//     originalFilename: string;
//     registrationStatus: string;
//     sha256Checksum: string;
//     uploadedAt: string;
// }

// /**
//  * User review response
//  */

// export interface UserReviewResponse {
//   active: boolean;
//   activePackageId: string | null;
//   adharNumber: string;
//   city: string;
//   createdAt: string; // Or Date if you parse it
//   declarationAccepted: boolean;
//   displayId: string | null;
//   email: string;
//   fullAddress: string;
//   fullName: string;
//   gstin: string | null;
//   kycId: string;
//   kycStatus: 'SUBMITTED' | 'PENDING' | 'APPROVED' | 'REJECTED';
//   onboardedBy: string | null;
//   panNumber: string;
//   phone: string;
//   pincode: string;
//   registrationStatus: string;
//   role: 'RETAILER' | 'DISTRIBUTOR' | 'ADMIN';
//   state: string;
//   updatedAt: string;
//   userId: string;
// }
