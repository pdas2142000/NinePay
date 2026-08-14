import {
    AirpayTransactionRequestHistoryResponse,
    RechargeRequestResponse,
    SupportTicketListResponse,
} from '../model/trackRequestSingle.model';
import { makeRequest } from '@core/network/makeRequest';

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
export const getSupportRequest = async (
    userId: string,
    page: number,
): Promise<SupportTicketListResponse> => {
    return makeRequest<SupportTicketListResponse>({
        service: 'wallet',
        method: 'get',
        url: `/api/v1/users/support/${userId}`,
        params: {
            size: '10',
            page,
        },
    });
};

/**
 * Fetches recharge request details for a specific user.
 * @param userId
 * @returns
 */
export const getRechargeRequest = async (
    userId: string,
): Promise<RechargeRequestResponse> => {
    return makeRequest<RechargeRequestResponse>({
        service: 'wallet',
        method: 'get',
        url: `/api/v1/users/wallet/recharge/details/${userId}/all`,
        params: {
            size: '10',
        },
    });
};

/**
 * Fetches the transaction history for a given user ID.
 * @param userId - The ID of the user for whom to fetch the transaction history.
 * @returns
 */
export const PGTransactionRequestHistoryApi = async (
    userId: string | null,
): Promise<AirpayTransactionRequestHistoryResponse> => {
    return makeRequest<AirpayTransactionRequestHistoryResponse>({
        service: 'wallet',
        method: 'get',
        url: 'api/v1/users/wallet/pg-transactions/all',
        params: {
            userId: userId,
            page: 0,
            size: 10,
        },
    });
};
