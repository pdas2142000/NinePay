/**Library */
import { useInfiniteQuery } from '@tanstack/react-query';

/**Local Imports */
import { getBbpsTransactionHistory } from './historyDetails.api';
import { historyDetailsKeys } from './historyDetails.key';

/**Types */
import type { BbpsTransactionHistoryResponse } from '../model/historyDetails.model';

export const useBbpsTransactionHistory = (
    userId: string,
    search: string,
    enabled: boolean,
) =>
    useInfiniteQuery<BbpsTransactionHistoryResponse>({
        queryKey: historyDetailsKeys.bbpsTransactions(userId, search),
        queryFn: ({ pageParam }) =>
            getBbpsTransactionHistory(userId, pageParam as number, search),
        initialPageParam: 0,
        getNextPageParam: (lastPage) =>
            lastPage.last || lastPage.isLast
                ? undefined
                : lastPage.currentPage + 1,
        enabled: enabled && Boolean(userId),
    });
