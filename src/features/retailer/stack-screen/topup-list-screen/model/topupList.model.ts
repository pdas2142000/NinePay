import { RouteProp } from '@react-navigation/native';

type TopupListRouteParams = {
    TopupList: {
        type: string;
    };
};

export type TopupListRouteProp = RouteProp<TopupListRouteParams, 'TopupList'>;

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

export interface RechargeRequestFilterData {
    category: string | null;
    startDate: string | null;
    endDate: string | null;
    status: string | null;
}

export interface ManualRequestItem {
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

export interface ManualRequestResponse {
    content: ManualRequestItem[];
    totalPages: number;
    pageSize: number;
    pageable: {
        pageNumber: number;
        pageSize: number;
    };
}
export interface TopupFilterData {
    startDate: string | null;
    endDate: string | null;
    status: string | null;
    rqtId: string | null;
    mode: string | null;
}

export interface TopupFilterContentProps {
    setFilterData: React.Dispatch<React.SetStateAction<TopupFilterData>>;
    setFilterModal: React.Dispatch<React.SetStateAction<boolean>>;
    filterData: TopupFilterData;
}
