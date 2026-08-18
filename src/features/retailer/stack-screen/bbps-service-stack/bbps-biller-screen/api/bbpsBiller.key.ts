export const bbpsBillerKeys = {
    list: (userId: string, subServiceId: number | string) =>
        ['bbps_billers_infinite', userId, subServiceId] as const,
};
