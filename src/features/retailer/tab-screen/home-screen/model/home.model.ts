export type WalletStatusType =
    | 'PENDING'
    | 'DETAILS_SUBMITTED'
    | 'UNDER_REVIEW'
    | 'APPROVED';

export interface WalletDetailsResponse {
    userId: string;
    walletUserStatus: WalletStatusType;
    payInWalletStatus: WalletStatusType;
    payInAvailableBalance: number;
    payInLockedBalance: number;
    payInTotalBalance: number;
    payOutWalletStatus: WalletStatusType;
    payOutAvailableBalance: number;
    payOutLockedBalance: number;
    payOutTotalBalance: number;
    walletSubmissionId: string;
}

export interface WalletActiveRequestProps {
    status?: WalletStatusType;
}

export type homeBannerResponse = {
    receiptId: string;
    bannerType: string;
    fileName: string;
    presignedUrl: string;
};

export type CatalogId = number | string;

export interface CatalogTime {
    hour: number;
    minute: number;
    second: number;
    nano: number;
}

interface CatalogItemBase {
    id: CatalogId;
    displayName: string;
    description: string;
    sortOrder: number;
    enabled: boolean;
    effectiveEnabled: boolean;
    startTime: CatalogTime | null;
    endTime: CatalogTime | null;
    createdAt: string;
    updatedAt: string;
    deletedAt: string | null;
}

export interface ServiceResponse extends CatalogItemBase {
    serviceCode: string;
    serviceName: string;
    serviceIcon: string | null;
}

export interface SubServiceResponse extends CatalogItemBase {
    serviceId: CatalogId;
    serviceCode: string;
    subServiceCode: string;
    subServiceName: string;
    providerCategoryName: string;
    subServiceIcon: string | null;
}

export interface ServiceWithSubServices extends ServiceResponse {
    subServices: SubServiceResponse[];
}

export interface PendingWalletContentProps {
    shouldAnimate: boolean;
    WalletStatus:
        | undefined
        | 'PENDING'
        | 'DETAILS_SUBMITTED'
        | 'UNDER_REVIEW'
        | 'APPROVED';
}
