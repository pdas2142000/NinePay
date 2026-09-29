export const unreadNotificationKeys = {
    count: (userId: string) => ['notification_unread_count', userId] as const,
};

export const transactionHistoryKeys = {
    list: (userId: string) => ['transaction_history_airpay', userId] as const,
};

export const topupListKeys = {
    online: (userId: string | null, type: string, search: string) =>
        ['online_topup_history', userId, type, search] as const,
    manual: (
        userId: string | null,
        type: string,
        search: string,
        filters: unknown,
    ) => ['recharge_request', userId, type, search, filters] as const,
};

export const trackRequestSingleKeys = {
    supportBase: (userId: string) =>
        ['track_support_request', userId, 'SUPPORT'] as const,
    support: (userId: string | null, filters?: unknown) =>
        ['track_support_request', userId, 'SUPPORT', filters] as const,
    recharge: (userId: string | null) =>
        ['recharge_request', userId, 'RECHARGE'] as const,
    paymentHistory: (userId: string | null) =>
        ['pg_transaction_request_history', userId] as const,
    paymentRequests: (userId: string | null) =>
        ['cms_payment_requests', userId] as const,
};

export const trackDetailsKeys = {
    support: (ticketId: string) => ['support_details_key', ticketId] as const,
    recharge: (rechargeId: string) =>
        ['recharge_details_key', rechargeId] as const,
    withdrawal: (requestId: string) =>
        ['withdrawal_details_key', requestId] as const,
    attachment: (ticketId: string) => ['attachment_key', ticketId] as const,
    payment: (userId: string | null, orderId: string) =>
        ['airpay_single_status', userId, orderId] as const,
    paymentRequest: (userId: string | null, cmsTxnId: string) =>
        ['cms_payment_request_details', userId, cmsTxnId] as const,
    commercial: (userId: string | null, transactionCustomId?: string) =>
        ['commercial_calculation', userId, transactionCustomId] as const,
};

export const paymentStatusKeys = {
    detail: (userId: string | null, orderId: string) =>
        ['payment-status', userId, orderId] as const,
};

export const SERVICE_CATALOG_STALE_TIME_MS = 60_000;

export const serviceCatalogKeys = {
    list: (userId: string) => ['service_catalog', userId] as const,
};
