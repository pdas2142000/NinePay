export type SupportTicket = {
    ticketId: string;
    ticketRef: string;
    userId: string;
    displayId: string;
    category: string;
    subCategory: string;
    message: string;
    status: string;
    createdAt: string;
    updatedAt: string;
};

export interface TrackRequestFilterData {
    category: string | null;
    startDate: string | null;
    endDate: string | null;
    status: string | null;
}

export interface TrackRequestFilterContentProps {
    setFilterData: React.Dispatch<React.SetStateAction<TrackRequestFilterData>>;
    setFilterModal: React.Dispatch<React.SetStateAction<boolean>>;
}

export interface ToggleOption<T extends string> {
    label: string;
    value: T;
}

export type RequestType = 'SUPPORT' | 'WALLET';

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

export type RequestTabType = 'SUPPORT' | 'RECHARGE' | 'WITHDRAW';

export interface ToggleType<T extends string> {
    label: string;
    value: T;
}

export interface SupportRequestDataProps {
    AllTicketsData: SupportTicketItem[];
    getStatusColor: (status: string) => string;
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

export interface WithdrawRequestItem {
    userId: string;
    customeWithdrawRequestId: string;
    amount: number;
    status: string;
    withdrawRequestId: string;
    isReceiptUploaded: boolean;
    createdAt: string;
    beneficiaryName: string;
    accountNumber: string;
    ifscCode: string;
    bankName: string;
}

export interface WithdrawRequestResponse {
    content: WithdrawRequestItem[];
    numberOfElements: number;
    paged: boolean;
    pageNumber: number;
    pageSize: number;
}
