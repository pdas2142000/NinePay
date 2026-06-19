import { useInfiniteQuery, useQuery } from '@tanstack/react-query';
import {
    getAttachment,
    getSingleTicketRequest,
    getTicketRequest,
} from './trackRequest.api';
import { TrackRequestFilterData } from '../../../models/content-models/track-request/trackRequest.model';
import { queryKeys } from '../../../services/config/queryKeys';
import { SingleTicketDetailsResponse } from '../../../models/content-models/track-request/TrackRequestSingle.model';

/**
 * Fetch support tickets with infinite pagination.
 * @param userId
 * @param filterData
 * @returns
 */
export const useTrackRequest = (
    userId: string | null,
    filterData: TrackRequestFilterData,
) => {
    return useInfiniteQuery({
        queryKey: queryKeys.TrackRequestKey(userId ?? '', filterData),
        queryFn: ({ pageParam }: { pageParam: number }) =>
            getTicketRequest(userId!, filterData, pageParam),
        enabled: !!userId,
        initialPageParam: 0,
        getNextPageParam: (lastPage) => {
            const currentPage = lastPage.pageable.pageNumber;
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
export const useSingleTicketDetails = (ticketId: string) => {
    return useQuery<SingleTicketDetailsResponse>({
        queryKey: queryKeys.SingleTrackRequestKey(ticketId),
        queryFn: () => getSingleTicketRequest(ticketId),
        enabled: !!ticketId,
    });
};

/**
 * Fetch attachments for a single support ticket.
 * @param ticketId
 * @returns
 */
export const useAttachment = (ticketId: string) => {
    return useQuery<string>({
        queryKey: queryKeys.AttachmentKey(ticketId),
        queryFn: () => getAttachment(ticketId),
        enabled: !!ticketId,
    });
};
