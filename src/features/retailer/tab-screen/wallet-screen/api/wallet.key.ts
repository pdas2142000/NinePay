/** Stable cache keys for wallet data. */
export const walletKeys = {
    walletInfo: (submissionId: string) => ['wallet_info', submissionId] as const,
    ownerBanks: () => ['all_owner_bank'] as const,
};
