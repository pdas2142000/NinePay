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

export type {
    OnlineTopupRequestHistoryItem as AirpayTransactionRequestHistoryItem,
    OnlineTopupHistoryResponse as AirpayTransactionRequestHistoryResponse,
} from '../../transaction-history-screen/model/transactionHistory.model';
