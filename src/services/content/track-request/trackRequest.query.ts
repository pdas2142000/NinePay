import { useInfiniteQuery, useQuery } from '@tanstack/react-query';
import {
    getAttachment,
    getRechargeRequest,
    getSingleRechargeRequest,
    getSingleTicketRequest,
    getTicketRequest,
    getWithdrawRequest,
} from './trackRequest.api';
import {
    RequestTabType,
    TrackRequestFilterData,
} from '@features/retailer/stack-screen/track-request-screen/model/trackRequestFilter.model';
import { queryKeys } from '../../../services/config/queryKeys';
import {
    RechargeRequestDetailsResponse,
    // RechargeRequestDetailsResponse,
    SingleTicketDetailsResponse,
} from '@features/retailer/stack-screen/track-request-single-screen/model/trackRequestDetails.model';

/**
 * Fetch support tickets with infinite pagination.
 * @param userId
 * @param filterData
 * @returns
 */
export const useTrackRequest = (
    userId: string | null,
    filterData: TrackRequestFilterData,
    activeToggle: RequestTabType,
) => {
    return useInfiniteQuery({
        queryKey: queryKeys.TrackRequestKey(
            userId ?? '',
            filterData,
            activeToggle,
        ),
        queryFn: ({ pageParam }: { pageParam: number }) =>
            getTicketRequest(userId!, filterData, pageParam),
        enabled: !!userId && activeToggle === 'SUPPORT',
        initialPageParam: 0,
        getNextPageParam: (lastPage) => {
            const currentPage = lastPage?.currentPage ?? 0;
            const totalPages = lastPage.totalPages;

            return currentPage + 1 < totalPages ? currentPage + 1 : undefined;
        },
    });
};

/**
 *  Fetch details for a single support ticket.
 * @param ticketId
 * @returns
 */
export const useSingleTicketDetails = (ticketId: string, type?: string) => {
    return useQuery<SingleTicketDetailsResponse>({
        queryKey: queryKeys.SingleTrackRequestKey(ticketId),
        queryFn: () => getSingleTicketRequest(ticketId),
        enabled: !!ticketId && type === 'support',
    });
};
/**
 *  Fetch details for a single support ticket.
 * @param ticketId
 * @returns
 */
export const useSingleRechargeDetails = (rechargeId: string, type: string) => {
    return useQuery<RechargeRequestDetailsResponse>({
        queryKey: queryKeys.SingleRechargeTrackRequestKey(rechargeId),
        queryFn: () => getSingleRechargeRequest(rechargeId),
        enabled: !!rechargeId && type === 'recharge',
    });
};

/**
 * Fetch attachments for a single support ticket.
 * @param ticketId
 * @returns
 */
export const useAttachment = (ticketId: string, type: string) => {
    return useQuery<string>({
        queryKey: queryKeys.AttachmentKey(ticketId),
        queryFn: () => getAttachment(ticketId, type),
        enabled: !!ticketId,
    });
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
    return useInfiniteQuery({
        queryKey: queryKeys.TrackRechargeRequestKey(
            userId ?? '',
            filterData,
            activeToggle,
        ),
        queryFn: ({ pageParam }: { pageParam: number }) =>
            getRechargeRequest(userId!, filterData, pageParam),
        enabled: !!userId && activeToggle === 'RECHARGE',
        initialPageParam: 0,
        getNextPageParam: (lastPage) => {
            const currentPage = lastPage?.pageable?.pageNumber ?? 0;
            const totalPages = lastPage.pageable?.pageSize;

            return currentPage + 1 < totalPages ? currentPage + 1 : undefined;
        },
    });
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
        queryKey: queryKeys.TrackWithdrawRequestKey(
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
