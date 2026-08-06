import { useInfiniteQuery } from '@tanstack/react-query';
import {
    ManualTopupHistoryApi,
    OnlineTopupHistoryApi,
} from './topupList.service';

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
export const useManualTopupHistory = (userId: string | null, type: string) => {
    return useInfiniteQuery({
        queryKey: ['recharge_request', userId, type],
        enabled: !!userId && type === 'manual',
        initialPageParam: 0,

        queryFn: ({ pageParam = 0 }) =>
            ManualTopupHistoryApi(userId!, pageParam),

        getNextPageParam: (lastPage) => {
            const currentPage = lastPage.pageable.pageNumber;
            const totalPages = lastPage.totalPages;

            return currentPage + 1 < totalPages ? currentPage + 1 : undefined;
        },
    });
};
