/** Stable cache keys for payment-status polling. */
export const paymentStatusKeys = {
    detail: (userId: string | null, orderId: string) =>
        ['payment-status', userId, orderId] as const,
};
