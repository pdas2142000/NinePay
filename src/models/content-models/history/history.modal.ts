export type HistoryType = 'PAYIN' | 'PAYOUT';
export interface ToggleOption<T extends string> {
    label: string;
    value: T;
}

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
};

export type TransactionHistoryResponse = {
    data: TransactionHistoryItem[];
    isLast: boolean;
    totalPages: number;
    pageSize: number;
    currentPage: number;
    totalElements: number;
};
export interface FilterData {
    minAmount: number | null;
    maxAmount: number | null;
    startDate: string | null;
    endDate: string | null;
    txnStatus: string | null;
    txnType: string | null;
    txnId: string | null;
}

export type TransactionHistoryProps = {
    userId: string | null;
    selectedType?: string | null | undefined;
    filterData?: FilterData;
};

export interface HistoryFilterContentProps {
    setFilterData: React.Dispatch<React.SetStateAction<FilterData>>;
    setFilterModal: React.Dispatch<React.SetStateAction<boolean>>;
    filterData: FilterData;
}
