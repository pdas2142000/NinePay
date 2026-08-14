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
            const nextPage = lastPage.currentPage + 1;
            return nextPage < lastPage.totalPages ? nextPage : undefined;
        },
        enabled: !!userId,
        initialPageParam: 0,
    });
};
