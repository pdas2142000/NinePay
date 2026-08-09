/**--------------------------------------Types------------------------------------- */

/** Company Document */
export interface CompanyDocument {
    url: string;
    mimeType: string;
    documentType: string;
    fileSizeBytes: number;
    originalFilename: string;
}

/** Company Documents Response */
export interface CompanyDocumentsResponse {
    documents: CompanyDocument[];
}

/** Company Branding Details Response */
export type CompanyBrandingDetailsResponse = {
    updatedBy: string;
    createdAt: string;
    updatedAt: string;
    reservedText: string;
    welcomeTitle: string;
    copyrightText: string;
    welcomeSubText: string;
    companyMobileBrandingId: number;
    forcedPasswordInfoText: string;
};
