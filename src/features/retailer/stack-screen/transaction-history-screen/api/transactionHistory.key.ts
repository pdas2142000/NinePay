/** Stable cache keys for paginated payment-gateway transactions. */
export const transactionHistoryKeys = {
    list: (userId: string) => ['transaction_history_airpay', userId] as const,
};
