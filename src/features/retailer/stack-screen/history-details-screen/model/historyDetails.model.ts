/** Supported service categories for the shared history details screen. */
export type HistoryDetailsType = 'AEPS' | 'DMT' | 'BBPS' | 'RECHARGE';

export interface RechargeHistoryItem {
    transactionId: string;
    requestId: string;
    accountNumber: string;
    amount: number;
    operatorCode: string;
    status: string;
    providerStatus: string | null;
    providerMessage: string | null;
    liveId: string | null;
    responseId: string | null;
    createdAt: string;
    updatedAt: string;
}

export interface RechargeHistoryResponse {
    content: RechargeHistoryItem[];
    number: number;
    size: number;
    totalElements: number;
    totalPages: number;
    numberOfElements: number;
    first: boolean;
    last: boolean;
    empty: boolean;
}

/** Route data required to render service-specific history details. */
export interface HistoryDetailsScreenParams {
    historyType: HistoryDetailsType;
    screenName: string;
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
    isRecharge?: boolean;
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

/** API transaction mapped to the bill-payment details display fields. */
export interface BbpsTransactionDetails extends BbpsTransactionHistoryItem {
    id: string;
    referenceId: string;
    serviceType: string | null;
    serviceName: string | null;
    billerName: string;
    customerParams: { label: string; key: string; value: string }[];
    customerName: string;
    status: string;
    transactionDate: string;
    failureReason?: string;
}

export interface BbpsTransactionHistoryResponse {
    data: BbpsTransactionHistoryItem[];
    currentPage: number;
    pageSize: number;
    totalElements: number;
    totalPages: number;
    last: boolean;
    isLast: boolean;
}
