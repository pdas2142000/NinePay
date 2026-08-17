export interface BbpsBillerMetadataResponse {
    id: number | string;
    billerId: number | string;
    providerBillerId: string;
    apiCode: string;
    metadataVersion: number;
    jsonData: Record<string, unknown>;
    current: boolean;
    changed: boolean;
    syncedAt: string;
    createdAt: string;
    updatedAt: string;
    deletedAt: string | null;
}
