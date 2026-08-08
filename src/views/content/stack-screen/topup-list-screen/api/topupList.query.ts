import { useInfiniteQuery } from '@tanstack/react-query';
import {
    ManualTopupHistoryApi,
    OnlineTopupHistoryApi,
} from './topupList.service';
import { TopupFilterData } from '../model/topupLIst.model';

export const useOnlineTopupHistory = (userId: string | null, type: string) => {
    return useInfiniteQuery({
        queryKey: ['online_topup_history', userId, type],
        enabled: !!userId && type === 'online',
        initialPageParam: 0,
        queryFn: ({ pageParam = 0 }) =>
            OnlineTopupHistoryApi(userId, pageParam),
        getNextPageParam: (lastPage) => {
            if (lastPage.last) {
                return undefined;
            }
            return lastPage.number + 1;
        },
    });
};

/**
 * Get manual topup history
 * @param userId
 * @param type
 */
export const useManualTopupHistory = (
    userId: string | null,
    type: string,
    filterData: TopupFilterData,
) => {
    return useInfiniteQuery({
        queryKey: ['recharge_request', userId, type, filterData],
        enabled: !!userId && type === 'manual',
        initialPageParam: 0,

        queryFn: ({ pageParam = 0 }) =>
            ManualTopupHistoryApi(userId!, filterData, pageParam),

        getNextPageParam: (lastPage) => {
            const currentPage = lastPage.pageable.pageNumber;
            const totalPages = lastPage.totalPages;

            return currentPage + 1 < totalPages ? currentPage + 1 : undefined;
        },
    });
};
