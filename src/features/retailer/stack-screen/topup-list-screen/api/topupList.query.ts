import { useInfiniteQuery } from '@tanstack/react-query';
import { ManualTopupHistoryApi, OnlineTopupHistoryApi } from './topupList.api';
import { TopupFilterData } from '../model/topupList.model';
import { topupListKeys } from './topupList.key';

export const useOnlineTopupHistory = (userId: string | null, type: string) => {
    return useInfiniteQuery({
        queryKey: topupListKeys.online(userId, type),
        enabled: !!userId && type === 'online',
        initialPageParam: 0,
        queryFn: ({ pageParam = 0 }) =>
            OnlineTopupHistoryApi(userId, pageParam),
        getNextPageParam: (lastPage) => {
            const nextPage = lastPage.currentPage + 1;
            return nextPage < lastPage.totalPages ? nextPage : undefined;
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
        queryKey: topupListKeys.manual(userId, type, filterData),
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
