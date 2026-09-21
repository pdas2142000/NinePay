/**Library */
import { useInfiniteQuery } from '@tanstack/react-query';

/**Local Import */
import {
    useInfinitePaymentRequestsQuery,
    useInfiniteSupportRequestsQuery,
    usePgTransactionsQuery,
    useRechargeRequestsQuery,
} from '@features/retailer/shared/api/retailerShared.query';
import {
    RequestTabType,
    TrackRequestFilterData,
    WithdrawalRequestFilterData,
} from '../model/trackRequestSingle.model';
import { trackRequestSingleKeys } from '@features/retailer/shared/api/retailerShared.key';
import { getWithdrawRequest } from '../../track-request-screen/api/trackRequest.api';
import { trackRequestKeys } from '../../track-request-screen/api/trackRequest.key';
import { formatDate } from '@utils';

export const useGetSupportRequest = (
    userId: string | null,
    activeToggle: RequestTabType | undefined,
    filterData: TrackRequestFilterData,
) => {
    return useInfiniteSupportRequestsQuery(
        userId,
        trackRequestSingleKeys.support(userId, filterData),
        !!userId && activeToggle === 'SUPPORT',
        (page) => ({
            size: '10',
            page,
            ...(filterData.status && { status: filterData.status }),
            ...(filterData.category && { category: filterData.category }),
            ...(filterData.startDate && {
                startDate: formatDate(filterData.startDate, 'YYYY-MM-DD'),
            }),
            ...(filterData.endDate && {
                endDate: formatDate(filterData.endDate, 'YYYY-MM-DD'),
            }),
        }),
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

export const usePaymentRequest = (
    userId: string | null,
    activeToggle: RequestTabType | undefined,
) =>
    useInfinitePaymentRequestsQuery(
        trackRequestSingleKeys.paymentRequests(userId),
        Boolean(userId) && activeToggle === 'PAYMENT_REQUEST',
        userId,
    );

/** Fetch withdrawal requests with infinite pagination. */
export const useWithdrawalRequest = (
    userId: string | null,
    activeToggle: RequestTabType,
    search: string,
    filterData: WithdrawalRequestFilterData,
) =>
    useInfiniteQuery({
        queryKey: trackRequestKeys.withdrawFiltered(
            userId ?? '',
            search,
            filterData,
        ),
        queryFn: ({ pageParam }) =>
            getWithdrawRequest(userId!, pageParam, {
                customeWithdrawRequestId: search,
                ...filterData,
            }),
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
export const usePGTransactionRequestHistory = (
    userId: string | null,
    activeToggle: string,
) => {
    return usePgTransactionsQuery(
        userId,
        trackRequestSingleKeys.paymentHistory(userId),
        !!userId && activeToggle === 'RECHARGE',
    );
};
