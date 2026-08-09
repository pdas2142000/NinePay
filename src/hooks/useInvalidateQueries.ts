import { useCallback } from 'react';
import { useQueryClient } from '@tanstack/react-query';

/**
 * A custom hook that provides a function to invalidate queries in the React Query cache.
 * This is useful for ensuring that the data displayed in the UI is up-to-date after performing actions that may change the underlying data.
 * The `invalidate` function takes a query key as an argument and invalidates all queries that match that key, prompting React Query to refetch the data when needed.
 * Example usage:
 * const { invalidate } = useInvalidateQueries();
 * await invalidate(['queryKey']);
 * @returns
 */
export const useInvalidateQueries = () => {
    const queryClient = useQueryClient();

    const invalidate = useCallback(
        async (queryKey: readonly unknown[]) => {
            await queryClient.invalidateQueries({
                queryKey,
                exact: false,
            });
        },
        [queryClient],
    );

    return {
        invalidate,
    };
};
