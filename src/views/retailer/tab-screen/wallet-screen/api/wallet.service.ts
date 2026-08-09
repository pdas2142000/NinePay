import { makeRequest } from '@comp/make-request/MakeRequest';
import { RechargeRequestResponse } from '@models/content-models/track-request/trackRequest.model';
import { OnlineTopupHistoryResponse } from '@screens/retailer/stack-screen/transaction-histroy-screen/model/transactionHistory.model';

/**
 * Fetches the transaction history for a given user ID.
 * @param userId - The ID of the user for whom to fetch the transaction history.
 * @returns
 */
export const PGTransactionHistoryApi = async (
    userId: string | null,
): Promise<OnlineTopupHistoryResponse> => {
    return makeRequest<OnlineTopupHistoryResponse>({
        service: 'wallet',
        method: 'get',
        url: 'api/v1/users/airpay-transactions',
        params: {
            userId: userId,
            size: '10',
        },
    });
};

/**
 * Recharge request API
 * @param userId
 * @returns
 */
export const RechargeRequest = async (
    userId: string | null,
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
