/**Library */
import { useInfiniteQuery } from '@tanstack/react-query';

/**Local Import */
import { TransactionHistoryResponse } from '../model/walletHistory.model';
import { walletHistoryApi } from './walletHistory.api';
import { FilterData } from '../model/historyFilter.model';
import { walletHistoryKeys } from './walletHistory.key';

export const useWalletHistory = (userId: string, filterData: FilterData) => {
    return useInfiniteQuery<TransactionHistoryResponse>({
        queryKey: walletHistoryKeys.list(userId, filterData),
        queryFn: ({ pageParam }) =>
            walletHistoryApi(userId, pageParam as number,filterData),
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
