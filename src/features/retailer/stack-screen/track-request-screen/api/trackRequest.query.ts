/**Library */
import { useInfiniteQuery } from '@tanstack/react-query';

/**Local Import */
import {
    getWithdrawRequest,
} from './trackRequest.api';
import {
    useInfiniteRechargeRequestsQuery,
    useInfiniteSupportRequestsQuery,
    useRechargeDetailsQuery,
    useRequestAttachmentQuery,
    useSupportTicketQuery,
} from '@features/retailer/shared/api/retailerShared.query';
import {
    RequestTabType,
    TrackRequestFilterData,
} from '@features/retailer/stack-screen/track-request-screen/model/trackRequestFilter.model';
import { trackRequestKeys } from './trackRequest.key';
import { formatDate } from '@utils';

export const useTrackRequest = (
    userId: string | null,
    filterData: TrackRequestFilterData,
    activeToggle: RequestTabType,
) => {
    return useInfiniteSupportRequestsQuery(
        userId,
        trackRequestKeys.list(
            userId ?? '',
            filterData,
            activeToggle,
        ),
        !!userId && activeToggle === 'SUPPORT',
        (page) => ({
            ...(filterData.status && { status: filterData.status }),
            ...(filterData.startDate && {
                startDate: formatDate(filterData.startDate, 'YYYY-MM-DD'),
            }),
            ...(filterData.endDate && {
                endDate: formatDate(filterData.endDate, 'YYYY-MM-DD'),
            }),
            ...(filterData.category && { category: filterData.category }),
            size: '10',
            page,
        }),
    );
};

/**
 *  Fetch details for a single support ticket.
 * @param ticketId
 * @returns
 */
export const useSingleTicketDetails = (ticketId: string, type?: string) => {
    return useSupportTicketQuery(
        ticketId,
        trackRequestKeys.single(ticketId),
        !!ticketId && type === 'support',
    );
};
/**
 *  Fetch details for a single support ticket.
 * @param ticketId
 * @returns
 */
export const useSingleRechargeDetails = (rechargeId: string, type: string) => {
    return useRechargeDetailsQuery(
        rechargeId,
        trackRequestKeys.singleRecharge(rechargeId),
        !!rechargeId && type === 'recharge',
    );
};

/**
 * Fetch attachments for a single support ticket.
 * @param ticketId
 * @returns
 */
export const useAttachment = (ticketId: string, type: string) => {
    return useRequestAttachmentQuery(
        ticketId,
        type,
        trackRequestKeys.attachment(ticketId),
        !!ticketId,
    );
};

/**
 * Fetch support tickets with infinite pagination.
 * @param userId
 * @param filterData
 * @returns
 */
export const useRechargeRequest = (
    userId: string | null,
    filterData: TrackRequestFilterData,
    activeToggle: RequestTabType,
) => {
    return useInfiniteRechargeRequestsQuery(
        userId,
        trackRequestKeys.rechargeList(
            userId ?? '',
            filterData,
            activeToggle,
        ),
        !!userId && activeToggle === 'RECHARGE',
        (page) => ({ size: '10', page }),
    );
};

/**
 * Fetch withdrawal requests with infinite pagination.
 * @param userId
 * @param filterData
 * @returns
 */
export const useWithdrawRequest = (
    userId: string | null,
    filterData: TrackRequestFilterData,
    activeToggle: RequestTabType,
) => {
    return useInfiniteQuery({
        queryKey: trackRequestKeys.withdrawList(
            userId ?? '',
            filterData,
            activeToggle,
        ),
        queryFn: ({ pageParam }: { pageParam: number }) =>
            getWithdrawRequest(userId!, filterData, pageParam),
        enabled: !!userId && activeToggle === 'WITHDRAW',
        initialPageParam: 0,
        getNextPageParam: (lastPage) => {
            const currentPage = lastPage?.pageNumber ?? 0;
            const totalPages = lastPage.pageSize;
            return currentPage + 1 < totalPages ? currentPage + 1 : undefined;
        },
    });
};
