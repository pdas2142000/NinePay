/** Stable cache keys for request-list summaries. */
export const trackRequestSingleKeys = {
    support: (userId: string | null) =>
        ['track_support_request', userId, 'SUPPORT'] as const,
    recharge: (userId: string | null) =>
        ['recharge_request', userId, 'RECHARGE'] as const,
    paymentHistory: (userId: string | null) =>
        ['pg_transaction_request_history', userId] as const,
};
