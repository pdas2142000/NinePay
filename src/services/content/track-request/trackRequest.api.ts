import { makeRequest } from '@comp/make-request/MakeRequest';
import {
    SupportTicketListResponse,
    TrackRequestFilterData,
} from '../../../models/content-models/track-request/trackRequest.model';
import { formatDate } from '../../../utils';
import { SingleTicketDetailsResponse } from '../../../models/content-models/track-request/TrackRequestSingle.model';

/**
 * Fetches support ticket requests for a specific user.
 *
 * Supports optional filtering by ticket status, category,
 * and date range (startDate → endDate).
 *
 * @param userId - Unique identifier of the user
 * @param filterData - Optional filters for ticket search
 * @returns Promise containing paginated support ticket list response
 */
export const getTicketRequest = async (
    userId: string,
    filterData: TrackRequestFilterData,
    pageParam: number,
): Promise<SupportTicketListResponse> => {
    return makeRequest<SupportTicketListResponse>({
        service: 'wallet',
        method: 'get',
        url: `/api/v1/users/support/${userId}`,
        params: {
            ...(filterData?.status && {
                status: filterData.status,
            }),
            ...(filterData?.startDate && {
                startDate: formatDate(filterData.startDate, 'YYYY-MM-DD'),
            }),
            ...(filterData?.endDate && {
                endDate: formatDate(filterData.endDate, 'YYYY-MM-DD'),
            }),
            ...(filterData?.category && { category: filterData.category }),
            size: '10',
            page: pageParam,
        },
    });
};

/**
 * Fetch single ticket details by ticket ID.
 * @param ticketId
 * @returns
 */
export const getSingleTicketRequest = async (
    ticketId: string,
): Promise<SingleTicketDetailsResponse> => {
    return makeRequest<SingleTicketDetailsResponse>({
        service: 'wallet',
        method: 'get',
        url: `/api/v1/users/support/ticket/${ticketId}`,
    });
};

export const getAttachment = async (id: string): Promise<string> => {
    return makeRequest<any>({
        service: 'wallet',
        method: 'get',
        url: `/api/v1/users/support/${id}/presigned-url`,
    });
};
