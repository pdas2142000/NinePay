/**Library */
import { useInfiniteQuery } from '@tanstack/react-query';

/**Local Import */
import {
    useInfiniteSupportRequestsQuery,
    usePgTransactionsQuery,
    useRechargeRequestsQuery,
} from '@features/retailer/shared/api/retailerShared.query';
import { RequestTabType } from '../model/trackRequestSingle.model';
import { trackRequestSingleKeys } from '@features/retailer/shared/api/retailerShared.key';
import { getWithdrawRequest } from '../../track-request-screen/api/trackRequest.api';
import { trackRequestKeys } from '../../track-request-screen/api/trackRequest.key';

export const useGetSupportRequest = (
    userId: string | null,
    activeToggle: RequestTabType | undefined,
) => {
    return useInfiniteSupportRequestsQuery(
        userId,
        trackRequestSingleKeys.support(userId),
        !!userId && activeToggle === 'SUPPORT',
        (page) => ({ size: '10', page }),
    );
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
    return useRechargeRequestsQuery(
        userId,
        trackRequestSingleKeys.recharge(userId),
        !!userId && activeToggle === 'RECHARGE',
    );
};

/** Fetch withdrawal requests with infinite pagination. */
export const useWithdrawalRequest = (
    userId: string | null,
    activeToggle: RequestTabType,
) =>
    useInfiniteQuery({
        queryKey: trackRequestKeys.withdrawBase(userId ?? ''),
        queryFn: ({ pageParam }) =>
            getWithdrawRequest(userId!, pageParam),
        initialPageParam: 0,
        enabled: !!userId && activeToggle === 'WITHDRAWAL',
        getNextPageParam: (lastPage) => {
            const nextPage = lastPage.number + 1;
            return nextPage < lastPage.totalPages ? nextPage : undefined;
        },
    });

/**
 * Get PG transaction request history
 */
export const usePGTransactionRequestHistory = (userId: string | null) => {
    return usePgTransactionsQuery(
        userId,
        trackRequestSingleKeys.paymentHistory(userId),
        !!userId,
    );
};
