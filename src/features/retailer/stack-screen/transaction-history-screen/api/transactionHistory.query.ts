import { useInfiniteQuery } from '@tanstack/react-query';
import { PGTransactionHistoryApi } from './transactionHistory.api';
import { transactionHistoryKeys } from './transactionHistory.key';

/**
 * Get PG transaction history
 */
export const usePGTransactionHistory = (userId: string | null) => {
    return useInfiniteQuery({
        queryKey: transactionHistoryKeys.list(userId ?? ''),
        queryFn: ({ pageParam }) =>
            PGTransactionHistoryApi(userId, pageParam, 10),
        getNextPageParam: (lastPage) => {
            return lastPage.last ? undefined : lastPage.number + 1;
        },
        enabled: !!userId,
        initialPageParam: 0,
    });
};
