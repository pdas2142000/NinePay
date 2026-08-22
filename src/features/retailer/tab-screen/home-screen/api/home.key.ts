/** Stable cache keys for the retailer home screen. */
export const HOME_DATA_STALE_TIME_MS = 60_000;

export const homeKeys = {
    walletStatus: (userId: string) => ['wallet_status', userId] as const,
    banners: () => ['home_banner'] as const,
};
