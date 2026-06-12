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
}

export interface WalletActiveRequestProps {
    status?: WalletStatusType;
}
