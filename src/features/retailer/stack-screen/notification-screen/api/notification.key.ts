/** Stable cache keys for user notifications. */
export const notificationKeys = {
    list: (userId: string) => ['notification', userId] as const,
};
