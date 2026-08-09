import { RouteProp } from '@react-navigation/native';
type TrackRequestRouteParams = {
    header: string;
    type: string;
};

export type RequestTabType = 'SUPPORT' | 'RECHARGE' | 'WITHDRAWAL';

export interface RequestListDataProps {
    ListData?: any[];
    getStatusColor: (status: string) => string;
    getStatusText: (status: string) => string;
    type: RequestTabType;
    headerType?: string;
}

export type TrackRequestRouteProp = RouteProp<
    { TrackRequest: TrackRequestRouteParams },
    'TrackRequest'
>;

export interface TrackRequestFilterData {
    category: string | null;
    startDate: string | null;
    endDate: string | null;
    status: string | null;
}

export interface SupportTicketItem {
    category: string;
    createdAt: string;
    displayId: string;
    message: string;
    status: string;
    subCategory: string;
    ticketId: string;
    ticketRef: string;
    updatedAt: string;
    userId: string;
}

export interface SupportTicketListResponse {
    data: SupportTicketItem[];
    isLast: boolean;
    totalPages: number;
    pageSize: number;
    currentPage: number;
    totalElements: number;
}

export interface RechargeRequestItem {
    amount: number;
    paymentMode: string;
    transactionId: string;
    rechargeRequestId: string;
    isReceiptUploaded: boolean;
    status: string;
    walletId: string;
    customeRechargeRequestId: string;
    email: string;
    phone: string;
    role: string;
    createdAt: string;
    companyBankName: string;
    companyBankLogoUrl: string;
}

export interface RechargeRequestResponse {
    content: RechargeRequestItem[];
    totalPages: number;
    pageSize: number;
    pageable: {
        pageNumber: number;
        pageSize: number;
    };
    totalElements: number;
}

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

export interface AirpayTransactionRequestHistoryItem {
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

export interface AirpayTransactionRequestHistoryResponse {
    totalElements: number;
    totalPages: number;
    pageable: Pageable;
    numberOfElements: number;
    first: boolean;
    last: boolean;
    size: number;
    content: AirpayTransactionRequestHistoryItem[];
    number: number;
    sort: Sort;
    empty: boolean;
}
