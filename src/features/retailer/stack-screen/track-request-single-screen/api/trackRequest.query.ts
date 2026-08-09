import { useInfiniteQuery, useQuery } from '@tanstack/react-query';
import { RequestTabType } from '../model/trackRequestSingle.model';
import {
    getRechargeRequest,
    getSupportRequest,
    PGTransactionRequestHistoryApi,
} from './trackRequest.service';

/**
 * Fetch support tickets with infinite pagination.
 * @param userId
 * @param filterData
 * @returns
 */
export const useGetSupportRequest = (
    userId: string | null,
    activeToggle: RequestTabType | undefined,
) => {
    return useInfiniteQuery({
        queryKey: ['track_support_request', userId, 'SUPPORT'],
        queryFn: ({ pageParam = 0 }) => getSupportRequest(userId!, pageParam),
        initialPageParam: 0,
        enabled: !!userId && activeToggle === 'SUPPORT',
        getNextPageParam: (lastPage) => {
            if (lastPage?.isLast) {
                return undefined;
            }

            return lastPage.currentPage + 1;
        },
    });
};

/**
 * Fetch recharge tickets .
 * @param userId
 * @param activeToggle
 * @returns
 */
export const useRechargeRequest = (
    userId: string | null,
    activeToggle: RequestTabType,
) => {
    return useQuery({
        queryKey: ['recharge_request', userId, 'RECHARGE'],
        queryFn: () => getRechargeRequest(userId!),
        enabled: !!userId && activeToggle === 'RECHARGE',
    });
};

/**
 * Get PG transaction request history
 */
export const usePGTransactionRequestHistory = (userId: string | null) => {
    return useQuery({
        queryKey: ['pg_transaction_request_history', userId],
        queryFn: () => PGTransactionRequestHistoryApi(userId),
        enabled: !!userId,
    });
};
