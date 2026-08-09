import { RouteProp } from '@react-navigation/native';

export interface accountDetailsType {
    label: string;
    value: string;
}
export interface AccountInfoRowProps {
    item: accountDetailsType;
    showDivider?: boolean;
}

type TransactionInfo = {
    status: string;
    referenceId: string;
    transactionId: string;
    transactionType: string;
    amount: number;
    date: string;
    updatedBalance: number;
    remarks?: string;
};

type RootStackParamList = {
    TransactionHistoryScreen: {
        transactionInfo: TransactionInfo;
    };
};

export type TransactionHistoryRouteProp = RouteProp<
    RootStackParamList,
    'TransactionHistoryScreen'
>;

export interface Sort {
    unsorted: boolean;
    sorted: boolean;
    empty: boolean;
}

export interface Pageable {
    unpaged: boolean;
    paged: boolean;
    pageSize: number;
    pageNumber: number;
    offset: number;
    sort: Sort;
}

export interface OnlineTopupRequestHistoryItem {
    merchantId: number;
    apTransactionId: number;
    amount: number;
    transactionStatus: string | null;
    message: string;
    apSecureHash: number;
    orderId: string;
    chmod: string;
    currencyCode: number;
    risk: number;
    transactionType: number;
    transactionPaymentStatus:
        | 'SUCCESS'
        | 'FAILED'
        | 'INITIATED'
        | 'PENDING'
        | 'PAYMENT_FORM_CREATED';
    transactionTime: string;
    reason: string | null;
    merchantName: string | null;
    customvar: string;
    billedAmount: number;
    customerVpa: string | null;
    status: string | null;
    method: string;
    action: string;
    userId: string;
    walletId: string;
    isoCurrency: string;
    checksum: string;
    encryptedRequest: string;
    paymentActionUrl: string;
    createdAt: string;
    updatedAt: string;
}

export interface OnlineTopupHistoryResponse {
    totalElements: number;
    totalPages: number;
    pageable: Pageable;
    numberOfElements: number;
    first: boolean;
    last: boolean;
    size: number;
    content: OnlineTopupRequestHistoryItem[];
    number: number;
    sort: Sort;
    empty: boolean;
}

export type AirpayTransactionHistoryResponse = OnlineTopupHistoryResponse;
