import { queryKeys } from '@services/config/queryKeys';
import { useInfiniteQuery } from '@tanstack/react-query';
import { PGTransactionHistoryApi } from './transactionHistory.service';

/**
 * Get PG transaction history
 */
export const usePGTransactionHistory = (userId: string | null) => {
    return useInfiniteQuery({
        queryKey: queryKeys.PGTransactionHistoryKey(userId ?? ''),
        queryFn: ({ pageParam }) =>
            PGTransactionHistoryApi(userId, pageParam, 10),
        getNextPageParam: (lastPage) => {
            return lastPage.last ? undefined : lastPage.number + 1;
        },
        enabled: !!userId,
        initialPageParam: 0,
    });
};
