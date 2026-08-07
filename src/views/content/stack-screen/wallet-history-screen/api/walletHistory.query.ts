import { useInfiniteQuery } from '@tanstack/react-query';
import { TransactionHistoryResponse } from '../model/walletHistory.model';
import { walletHistoryApi } from './walletHistory.service';
import { FilterData } from '@models/content-models/history/history.modal';

export const useWalletHistory = (userId: string, filterData: FilterData) => {
    return useInfiniteQuery<TransactionHistoryResponse>({
        queryKey: ['wallet_history', userId,filterData],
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
