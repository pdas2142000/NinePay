import { useCallback, useState } from 'react';

/**
 * Reusable pull-to-refresh hook.
 *
 * Executes one or more async refresh functions in parallel and manages
 * the RefreshControl loading state.
 *
 * Features:
 * - Prevents multiple refresh requests from running simultaneously.
 * - Executes all provided refresh functions using Promise.all().
 * - Automatically handles the refreshing state.
 * - Can be reused across any screen in the application.
 *
 * Example:
 * const { refetch: refetchWalletStatus } = useWalletStatus(userId);
 * const { refetch: refetchProfile } = useProfile(userId);
 *
 * const { refreshing, onRefresh } = usePullToRefresh([
 *     refetchWalletStatus,
 *     refetchProfile,
 * ]);
 *
 * @param refreshFunctions Array of async functions to execute when refreshing.
 * @returns Object containing:
 * - refreshing: Boolean indicating whether refresh is in progress.
 * - onRefresh: Function to trigger refresh operation.
 */
export const usePullToRefresh = (
    refreshFunctions: Array<() => Promise<unknown>>,
) => {
    const [refreshing, setRefreshing] = useState(false);

    /**
     * Executes all refresh functions in parallel and updates
     * the refreshing state accordingly.
     */
    const onRefresh = useCallback(async () => {
        // Prevent duplicate refresh requests.
        if (refreshing) {
            return;
        }

        try {
            setRefreshing(true);

            await Promise.allSettled(
                refreshFunctions.map((refreshFn) => refreshFn()),
            );
        } catch (error) {
            console.error('Refresh Error:', error);
        } finally {
            setRefreshing(false);
        }
    }, [refreshFunctions, refreshing]);

    return {
        refreshing,
        onRefresh,
    };
};
