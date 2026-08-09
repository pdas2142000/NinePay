/** Stable cache keys for retailer profile data. */
export const profileKeys = {
    details: (userId: string) => ['user_profile', userId] as const,
    kycDetails: (userId: string) => ['user_kyc_details', userId] as const,
};
