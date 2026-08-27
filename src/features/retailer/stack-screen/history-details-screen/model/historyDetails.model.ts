import type { BbpsServiceHistoryItem } from '@features/retailer/tab-screen/history-screen/helper';

/** Supported service categories for the shared history details screen. */
export type HistoryDetailsType = 'AEPS' | 'DMT' | 'BBPS';

/** Route data required to render service-specific history details. */
export interface HistoryDetailsScreenParams {
    historyType: HistoryDetailsType;
    historyData?: BbpsServiceHistoryItem[];
}

export interface BbpsHistoryDetailsProps {
    historyData: BbpsTransactionHistoryItem[];
}

/** Applied BBPS history filters. Null values are omitted from the API request. */
export interface BbpsHistoryFilterData {
    startDate: string | null;
    endDate: string | null;
    transactionStatus: string | null;
    billerCategory: string | null;
    paymentMode: string | null;
}

export interface BbpsHistoryFilterContentProps {
    filterData: BbpsHistoryFilterData;
    setFilterData: React.Dispatch<React.SetStateAction<BbpsHistoryFilterData>>;
    setFilterModal: React.Dispatch<React.SetStateAction<boolean>>;
}

export interface BbpsTransactionHistoryItem {
    transactionId: string;
    userId: string;
    ninepayTransctionCustomId: string;
    billerId: string;
    billerCategory: string | null;
    customerMobile: string;
    customerEmail: string;
    remitterName: string;
    fetchRequestId: string;
    paymentRequestId: string;
    amount: number;
    paymentChannel: string;
    convenienceFee: number;
    totalAmount: number;
    paymentMode: string;
    transactionStatus: string;
    providerStatus: string | null;
    failureMessage: string | null;
    initiatedAt: string;
    completedAt: string;
    createdAt: string;
    updatedAt: string;
}

export type BbpsTransactionDetails = BbpsServiceHistoryItem &
    BbpsTransactionHistoryItem;

export interface BbpsTransactionHistoryResponse {
    data: BbpsTransactionHistoryItem[];
    currentPage: number;
    pageSize: number;
    totalElements: number;
    totalPages: number;
    last: boolean;
    isLast: boolean;
}
