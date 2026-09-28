/**Library */
import { useInfiniteQuery } from '@tanstack/react-query';

/**Local Import */
import { TransactionHistoryResponse } from '../model/walletTransactions.model';
import { walletTransactionsApi } from './walletTransactions.api';
import { FilterData } from '../model/historyFilter.model';
import { walletTransactionsKeys } from './walletTransactions.key';

export const useWalletTransactions = (
    userId: string,
    search: string,
    filterData: FilterData,
) => {
    return useInfiniteQuery<TransactionHistoryResponse>({
        queryKey: walletTransactionsKeys.list(userId, search, filterData),
        queryFn: ({ pageParam }) =>
            walletTransactionsApi(
                userId,
                pageParam as number,
                search,
                filterData,
            ),
        initialPageParam: 0,
        getNextPageParam: (lastPage) => {
            if (lastPage.isLast) {
                return undefined;
            }
            return lastPage.currentPage + 1;
        },
        enabled: !!userId,
    });
};
