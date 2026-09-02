export interface WithdrawMoneyOfflineFormValue {
    amount: string;
    bankDetailsId: string;
    note: string;
}

export interface WithdrawQuickAmount {
    id: string;
    amount: number;
}

export interface WithdrawMoneyOfflinePayload {
    amount: number;
    bankDetailsId: string;
    remarks: string;
}

export interface WithdrawMoneyOfflineMutationParams {
    userId: string;
    payload: WithdrawMoneyOfflinePayload;
}

export type WithdrawMoneyOfflineStatus =
    | 'SUBMITTED'
    | 'PENDING'
    | 'APPROVED'
    | 'REJECTED'
    | 'PROCESSED';

export interface WithdrawMoneyOfflineResponse {
    withdInnerRequestId: string;
    withdPublicRequestId: string;
    userId: string;
    walletId: string;
    walletType: string;
    amount: number;
    beneficiaryName: string;
    accountNumber: string;
    ifscCode: string;
    bankName: string;
    remarks: string;
    status: WithdrawMoneyOfflineStatus;
    rejectionReason: string | null;
    requestedAt: string;
    reviewedAt: string | null;
    processedAt: string | null;
    reviewedBy: string | null;
    processedBy: string | null;
    isReceiptUploaded: boolean;
    version: number;
    createdAt: string;
    updatedAt: string;
    deletedAt: string | null;
}
