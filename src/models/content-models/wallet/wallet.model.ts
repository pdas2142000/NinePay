export type PaymentMode =
    | 'CASH_DEPOSIT'
    | 'CHEQUE_DEPOSIT'
    | 'NEFT'
    | 'RTGS'
    | 'UPI'
    | 'BANK_TRANSFER';

export type DepositMoneyPayload = {
    amount: number;
    paymentMode: PaymentMode;
    transactionId: string;
    remarks: string;
    paymentDate: string; // ISO date string
};

export type DepositMoneyMutationPayload = {
    data: DepositMoneyPayload;
    userId: string;
};

export interface DepositMoneyResponse {
    walletRechargeId: string;
    rechargeRequestId: string;
    userId: string;
    walletId: string;
    amount: number;
    paymentMode: string;
    transactionId: string;
    status: string;
}

export type DocumentResponse = {
    receipt: boolean;
    fileName: string;
    rechargeRequestId: string;
};

export interface WalletBannerProps {
    imageUri?: string;
    title?: string;
}