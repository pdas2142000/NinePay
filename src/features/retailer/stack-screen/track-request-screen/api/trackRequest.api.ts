import { makeRequest } from '@comp/make-request/MakeRequest';
import {
    RechargeRequestResponse,
    SupportTicketListResponse,
    TrackRequestFilterData,
    WithdrawRequestResponse,
} from '@features/retailer/stack-screen/track-request-screen/model/trackRequestFilter.model';
import { formatDate } from '../../../../../utils';
import {
    RechargeRequestDetailsResponse,
    // RechargeRequestDetailsResponse,
    SingleTicketDetailsResponse,
} from '@features/retailer/stack-screen/track-request-single-screen/model/trackRequestDetails.model';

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
    return makeRequest({
        service: 'wallet',
        method: 'get',
        url: `/api/v1/users/support/ticket/${ticketId}`,
    });
};

/**
 * Fetch single ticket details by ticket ID.
 * @param ticketId
 * @returns
 */
export const getSingleRechargeRequest = async (
    rechargeId: string,
): Promise<RechargeRequestDetailsResponse> => {
    return makeRequest({
        service: 'wallet',
        method: 'get',
        url: `/api/v1/users/wallet/recharge/details/${rechargeId}`,
    });
};

/**
 * Fetch single ticket details by ticket ID.
 * @param ticketId
 * @returns
 */
export const getSingleWalletRequest = async (
    walletId: string,
): Promise<RechargeRequestDetailsResponse> => {
    return makeRequest({
        service: 'wallet',
        method: 'get',
        url: `/api/v1/users/wallet/recharge/details/${walletId}`,
    });
};

export const getAttachment = async (
    id: string,
    type: string,
): Promise<string> => {
    const url =
        type === 'recharge'
            ? `/api/v1/users/wallet/document/${id}/presigned-url
`
            : `/api/v1/users/support/${id}/presigned-url`;
    return makeRequest<any>({
        service: 'wallet',
        method: 'get',
        url: url,
    });
};

/**
 * Recharge request API
 * @param userId
 * @param filterData
 * @param pageParam
 * @returns
 */
export const getRechargeRequest = async (
    userId: string,
    filterData: TrackRequestFilterData,
    pageParam: number,
): Promise<RechargeRequestResponse> => {
    return makeRequest<RechargeRequestResponse>({
        service: 'wallet',
        method: 'get',
        url: `/api/v1/users/wallet/recharge/details/${userId}/all`,
        params: {
            // ...(filterData?.status && {
            //     status: filterData.status,
            // }),
            // ...(filterData?.startDate && {
            //     startDate: formatDate(filterData.startDate, 'YYYY-MM-DD'),
            // }),
            // ...(filterData?.endDate && {
            //     endDate: formatDate(filterData.endDate, 'YYYY-MM-DD'),
            // }),
            // ...(filterData?.category && { category: filterData.category }),
            size: '10',
            page: pageParam,
        },
    });
};

/**
 * Recharge request API
 * @param userId
 * @param filterData
 * @param pageParam
 * @returns
 */
export const getWithdrawRequest = async (
    userId: string,
    filterData: TrackRequestFilterData,
    pageParam: number,
): Promise<WithdrawRequestResponse> => {
    return makeRequest<WithdrawRequestResponse>({
        service: 'wallet',
        method: 'get',
        url: `/api/v1/users/wallet/withdraw/${userId}/all`,
        params: {
            // ...(filterData?.status && {
            //     status: filterData.status,
            // }),
            // ...(filterData?.startDate && {
            //     startDate: formatDate(filterData.startDate, 'YYYY-MM-DD'),
            // }),
            // ...(filterData?.endDate && {
            //     endDate: formatDate(filterData.endDate, 'YYYY-MM-DD'),
            // }),
            // ...(filterData?.category && { category: filterData.category }),
            size: '10',
            page: pageParam,
        },
    });
};
