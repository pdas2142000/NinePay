import { makeRequest } from '@comp/make-request/MakeRequest';
import { TransactionHistoryResponse } from '../model/walletHistory.model';

export const walletHistoryApi = async (
    userId: string,
): Promise<TransactionHistoryResponse> => {
    return makeRequest<TransactionHistoryResponse>({
        service: 'wallet',
        method: 'get',
        url: `/api/v1/users/wallet-ledger/${userId}/details`,
    });
};
