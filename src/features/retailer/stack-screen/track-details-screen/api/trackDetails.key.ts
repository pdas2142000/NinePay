/** Stable cache keys for individual tracked-request details. */
export const trackDetailsKeys = {
    support: (ticketId: string) => ['support_details_key', ticketId] as const,
    recharge: (rechargeId: string) =>
        ['recharge_details_key', rechargeId] as const,
    attachment: (ticketId: string) => ['attachment_key', ticketId] as const,
    payment: (userId: string | null, orderId: string) =>
        ['airpay_single_status', userId, orderId] as const,
};
