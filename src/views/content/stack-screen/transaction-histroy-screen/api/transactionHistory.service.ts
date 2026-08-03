import { makeRequest } from '@comp/make-request/MakeRequest';
import { AirpayTransactionHistoryResponse } from '../model/transactionHistory.model';

/**
 * Fetches the transaction history for a given user ID.
 * @param userId - The ID of the user for whom to fetch the transaction history.
 * @returns
 */
export const PGTransactionHistoryApi = async (
    userId: string | null,
    page: number = 0,
    size: number = 10,
): Promise<AirpayTransactionHistoryResponse> => {
    return makeRequest<AirpayTransactionHistoryResponse>({
        service: 'wallet',
        method: 'get',
        url: 'api/v1/wallet/topups/airpay-transactions',
        params: {
            userId: userId,
            page: page,
            size: size,
        },
    });
};
