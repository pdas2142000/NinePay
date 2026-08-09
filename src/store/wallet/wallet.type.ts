export type WalletStatusType =
    | 'PENDING'
    | 'DETAILS_SUBMITTED'
    | 'UNDER_REVIEW'
    | 'APPROVED';

/** Wallet balances and activation statuses returned by the wallet API. */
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
