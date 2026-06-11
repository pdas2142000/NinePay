export type HistoryType = 'PAYIN' | 'PAYOUT';
export interface ToggleOption<T extends string> {
    label: string;
    value: T;
}

export type TransactionHistoryItem = {
    amount: number;
    createdAt: string;
    previousBalance: number;
    referenceId: string;
    txnId: string;
    txnStatus: 'SUCCESS' | 'FAILED' | 'PENDING' | 'CREATED';
    txnType: 'CREDIT' | 'DEBIT';
    updatedBalance: number;
    walletId: string | null;
    walletType: 'PAYOUT' | 'PAYIN';
};

export type TransactionHistoryResponse = {
    data: TransactionHistoryItem[];
    isLast: boolean;
    totalPages: number;
    pageSize: number;
    currentPage: number;
    totalElements: number;
};

export type TransactionHistoryProps = {
    userId: string | null;
    selectedType: string;
};
