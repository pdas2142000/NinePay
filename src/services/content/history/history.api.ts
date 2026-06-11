import { makeRequest } from '@comp/make-request/MakeRequest';
import { TransactionHistoryResponse } from '../../../models/content-models/history/history.modal';

export const TransactionHistory = async (
    userId: string,
    selectedType: string,
): Promise<TransactionHistoryResponse> => {
    return makeRequest<TransactionHistoryResponse>({
        service: 'wallet',
        method: 'get',
        url: `/api/v1/admin/wallet-ledger/${userId}/details`,
        params: {
            walletType: selectedType,
        },
    });
};
