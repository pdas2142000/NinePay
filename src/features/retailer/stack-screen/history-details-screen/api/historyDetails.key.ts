export const historyDetailsKeys = {
    bbpsTransactions: (userId: string, search: string) =>
        ['bbps_transaction_history', userId, search] as const,
};
