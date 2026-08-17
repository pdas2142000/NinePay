/** Stable cache keys for the retailer home screen. */
export const homeKeys = {
    walletStatus: (userId: string) => ['wallet_status', userId] as const,
    banners: () => ['home_banner'] as const,
    serviceCatalog: (userId: string) =>
        ['home_service_catalog', userId] as const,
};
