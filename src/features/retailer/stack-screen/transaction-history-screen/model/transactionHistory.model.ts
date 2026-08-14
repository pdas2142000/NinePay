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

export interface OnlineTopupRequestHistoryItem {
    userId: string;
    fullName: string;
    email: string;
    phone: string;
    role: string;
    orderId: string;
    chmod: string;
    amount: number;
    topupStatus: string;
    transactionPaymentStatus: string;
    pgType: string;
    createdAt: string;
    updatedAt: string;
}

export interface OnlineTopupHistoryResponse {
    data: OnlineTopupRequestHistoryItem[];
    currentPage: number;
    pageSize: number;
    totalElements: number;
    totalPages: number;
    last: boolean;
}

export type AirpayTransactionHistoryResponse = OnlineTopupHistoryResponse;
