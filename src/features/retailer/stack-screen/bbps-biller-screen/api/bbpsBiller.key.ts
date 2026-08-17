export const bbpsBillerKeys = {
    list: (userId: string, subServiceId: number | string) =>
        ['bbps_billers', userId, subServiceId] as const,
};
