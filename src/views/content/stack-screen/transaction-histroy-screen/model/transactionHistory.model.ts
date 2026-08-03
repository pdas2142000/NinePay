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

export interface AirpayTransactionHistoryItem {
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

export interface AirpayTransactionHistoryResponse {
    totalElements: number;
    totalPages: number;
    pageable: Pageable;
    numberOfElements: number;
    first: boolean;
    last: boolean;
    size: number;
    content: AirpayTransactionHistoryItem[];
    number: number;
    sort: Sort;
    empty: boolean;
}
