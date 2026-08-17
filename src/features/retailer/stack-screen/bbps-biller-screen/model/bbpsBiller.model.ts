export interface BbpsBillerResponse {
    id: number | string;
    serviceId: number | string;
    subServiceId: number | string;
    serviceCode: string;
    subServiceCode: string;
    billerCode: string;
    billerName: string;
    billerAliasName: string;
    providerBillerId: string;
    providerStatus: string;
    billerCoverage: string;
    billerIcon: string | null;
    billerAdhoc: boolean;
    billerTimeoutMinutes: number;
    fetchRequirement: string;
    validationRequirement: string;
    paymentExactness: string;
    planMdmRequirement: string;
    supportDeemed: boolean;
    supportPendingStatus: boolean;
    enabled: boolean;
    effectiveEnabled: boolean;
    lastSyncedAt: string;
    createdAt: string;
    updatedAt: string;
    deletedAt: string | null;
}

export interface BbpsBillersPageResponse {
    data: BbpsBillerResponse[];
    currentPage: number;
    pageSize: number;
    totalElements: number;
    totalPages: number;
    last: boolean;
}

export type BbpsBillersApiResponse =
    | BbpsBillersPageResponse
    | BbpsBillerResponse[];
