import { makeRequest } from '@comp/make-request/MakeRequest';
import {
    FilterData,
    TransactionHistoryResponse,
} from '../../../models/content-models/history/history.modal';

export const TransactionHistory = async (
    userId: string,
    selectedType: string,
    filterData?: FilterData,
): Promise<TransactionHistoryResponse> => {
    return makeRequest<TransactionHistoryResponse>({
        service: 'wallet',
        method: 'get',
        url: `/api/v1/admin/wallet-ledger/${userId}/details`,
        params: {
            walletType: selectedType,

            // Add only filter values that exist
            ...(filterData?.txnId && { txnId: filterData.txnId }),
            ...(filterData?.minAmount !== null && {
                minAmount: filterData?.minAmount,
            }),
            ...(filterData?.maxAmount !== null && {
                maxAmount: filterData?.maxAmount,
            }),
            ...(filterData?.startDate && {
                startDate: filterData?.startDate,
            }),
            ...(filterData?.endDate && {
                endDate: filterData?.endDate,
            }),
            ...(filterData?.txnStatus && {
                txnStatus: filterData?.txnStatus,
            }),
            ...(filterData?.txnType && {
                txnType: filterData?.txnType,
            }),
        },
    });
};
