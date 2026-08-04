export interface CompanyDocument {
    documentType: string;
    originalFilename: string;
    mimeType: string;
    fileSizeBytes: number;
    url: string;
}

export interface CompanyDocumentsResponse {
    documents: CompanyDocument[];
}

export type CompanyBrandingDetailsResponse = {
    companyMobileBrandingId: number;
    welcomeTitle: string;
    welcomeSubText: string;
    copyrightText: string;
    reservedText: string;
    forcedPasswordInfoText: string;
    updatedBy: string;
    createdAt: string;
    updatedAt: string;
};
