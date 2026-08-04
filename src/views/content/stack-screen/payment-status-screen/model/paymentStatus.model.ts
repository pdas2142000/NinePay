import { RouteProp } from '@react-navigation/native';
export interface accountDetailsType {
    label: string;
    value: string;
    status?:
        | 'SUCCESS'
        | 'FAILED'
        | 'INITIATED'
        | 'PENDING'
        | 'PAYMENT_FORM_CREATED';
    isCopy?: boolean;
    handleCopy?: (text: string) => void;
}

export interface AccountInfoRowProps {
    item: accountDetailsType;
    showDivider?: boolean;
}

type RootStackParamList = {
    PaymentStatus: {
        orderId: string;
        type: 'VIEW_TRANSACTION';
    };
};

export type PaymentStatusRouteProp = RouteProp<
    RootStackParamList,
    'PaymentStatus'
>;

export interface PaymentStatusApiProps {
    userId: string | null;
    orderId: string;
}

export interface AirpayTransactionResponse {
    airpayTopupId: string;
    userId: string;
    walletId: string;
    orderId: string;
    airpayTransactionId: string;
    merchantId: string;
    amount: number;
    billedAmount: number;
    currencyCode: string;
    isoCurrency: string;
    transactionPaymentStatus:
        | 'SUCCESS'
        | 'FAILED'
        | 'INITIATED'
        | 'PENDING'
        | 'PAYMENT_FORM_CREATED';
    transactionStatus: number;
    statusMessage: string;
    chmod: string;
    risk: string;
    transactionType: number;
    transactionReason: string;
    customVar: string;
    apSecureHash: string;
    paymentMethod: string;
    transactionTime: string;
    paidAt: string;
    failedAt: string;
    verifiedAt: string;
    createdAt: string;
    updatedAt: string;
}
