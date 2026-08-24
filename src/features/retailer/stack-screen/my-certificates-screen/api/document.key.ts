export const documentKeys = {
    list: (userId: string, displayId: string) =>
        ['retailer-documents', userId, displayId] as const,
};
