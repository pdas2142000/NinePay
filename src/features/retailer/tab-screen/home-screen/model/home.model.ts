import type { WalletActivationStatus } from '@store/wallet/wallet.type';

export type WalletStatusType =
    | 'PENDING'
    | 'DETAILS_SUBMITTED'
    | 'UNDER_REVIEW'
    | 'REJECTED'
    | 'APPROVED';

export interface WalletDetailsResponse {
    userId: string;
    walletUserStatus: WalletStatusType;
    payInWalletStatus: WalletActivationStatus;
    payInAvailableBalance: number;
    payInLockedBalance: number;
    payInTotalBalance: number;
    payOutWalletStatus: WalletActivationStatus;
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

export interface PendingWalletContentProps {
    shouldAnimate: boolean;
    WalletStatus:
        | undefined
        | 'PENDING'
        | 'DETAILS_SUBMITTED'
        | 'UNDER_REVIEW'
        | 'APPROVED'
        | 'REJECTED';
}
