/** Stable cache keys for online wallet top-up initialization. */
export const addMoneyOnlineKeys = {
    initialPayment: (userId: string | null, amount: number) =>
        ['airpay-initial', userId, amount] as const,
};
