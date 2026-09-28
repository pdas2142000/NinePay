export type TransactionHistoryItem = {
    amount: number;
    createdAt: string;
    previousBalance: number;
    txnCustomeId: string;
    externalCustomId: string;
    txnId: string;
    txnStatus: 'SUCCESS' | 'FAILED' | 'PENDING' | 'CREATED' | 'REJECTED';
    txnType: 'CREDIT' | 'DEBIT';
    updatedBalance: number;
    walletId: string | null;
    walletType: 'PAYOUT' | 'PAYIN';
    Icon?: React.ComponentType | null;
    size?: number | null;
    color?: string | null;
    remarks?: string;
    sourceType?: string;
};

export type TransactionHistoryResponse = {
    data: TransactionHistoryItem[];
    isLast: boolean;
    totalPages: number;
    pageSize: number;
    currentPage: number;
    totalElements: number;
};
