/**Library */
import { useInfiniteQuery } from '@tanstack/react-query';

/**Local Imports */
import {
    getBbpsTransactionHistory,
    getRechargeHistory,
} from './historyDetails.api';
import { historyDetailsKeys } from './historyDetails.key';

/**Types */
import type {
    BbpsHistoryFilterData,
    BbpsTransactionHistoryResponse,
} from '../model/historyDetails.model';

export const useRechargeHistory = (
    userId: string,
    enabled: boolean,
    accountNumber: string,
    filterData: BbpsHistoryFilterData,
) =>
    useInfiniteQuery({
        // Search and applied filters isolate pages and restart pagination at page zero.
        queryKey: historyDetailsKeys.recharge(
            userId,
            accountNumber,
            filterData,
        ),
        queryFn: ({ pageParam }) =>
            getRechargeHistory(userId, pageParam, accountNumber, filterData),
        initialPageParam: 0,
        getNextPageParam: (lastPage) =>
            lastPage.last ||
            lastPage.empty ||
            lastPage.number + 1 >= lastPage.totalPages
                ? undefined
                : lastPage.number + 1,
        enabled: enabled && Boolean(userId),
    });

export const useBbpsTransactionHistory = (
    userId: string,
    search: string,
    filterData: BbpsHistoryFilterData,
    enabled: boolean,
) =>
    useInfiniteQuery<BbpsTransactionHistoryResponse>({
        // Filter data in the key starts a fresh paginated query after Submit/Clear.
        queryKey: historyDetailsKeys.bbpsTransactions(
            userId,
            search,
            filterData,
        ),
        queryFn: ({ pageParam }) =>
            getBbpsTransactionHistory(
                userId,
                pageParam as number,
                search,
                filterData,
            ),
        initialPageParam: 0,
        getNextPageParam: (lastPage) =>
            lastPage.last || lastPage.isLast
                ? undefined
                : lastPage.currentPage + 1,
        enabled: enabled && Boolean(userId),
    });
