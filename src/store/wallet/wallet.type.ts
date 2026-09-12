export type WalletStatusType =
    | 'PENDING'
    | 'DETAILS_SUBMITTED'
    | 'UNDER_REVIEW'
    | 'APPROVED'
    | 'REJECTED'
    | null;

export type WalletActivationStatus = 'ACTIVE' | 'INACTIVE' | null;

/** Wallet balances and activation statuses returned by the wallet API. */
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
