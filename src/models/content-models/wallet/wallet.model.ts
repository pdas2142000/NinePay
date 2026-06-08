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
