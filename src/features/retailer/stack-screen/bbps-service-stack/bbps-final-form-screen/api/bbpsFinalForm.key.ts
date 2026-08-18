export const bbpsFinalFormKeys = {
    metadata: (userId: string, billerId: number | string) =>
        ['bbps_biller_metadata', userId, billerId] as const,
};
