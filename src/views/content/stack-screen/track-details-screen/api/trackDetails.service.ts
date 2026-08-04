import { makeRequest } from '@comp/make-request/MakeRequest';
import {
    RechargeTicketDetailsResponse,
    SupportTicketDetailsResponse,
} from '../model/trackDetails.model';

/**
 * Fetch single ticket details by ticket ID.
 * @param ticketId
 * @returns
 */
export const getSupportTicketRequest = async (
    ticketId: string,
): Promise<SupportTicketDetailsResponse> => {
    console.log('ticketId', ticketId);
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
export const getRechargeRequest = async (
    rechargeId: string,
): Promise<RechargeTicketDetailsResponse> => {
    return makeRequest({
        service: 'wallet',
        method: 'get',
        url: `/api/v1/users/wallet/recharge/details/${rechargeId}`,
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
