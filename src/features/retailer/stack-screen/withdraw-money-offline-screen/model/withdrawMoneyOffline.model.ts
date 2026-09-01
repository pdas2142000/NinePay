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
