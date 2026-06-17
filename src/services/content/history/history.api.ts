import { makeRequest } from '@comp/make-request/MakeRequest';
import {
    FilterData,
    TransactionHistoryResponse,
} from '../../../models/content-models/history/history.modal';
import { formatDate } from '../../../utils';

export const TransactionHistory = async (
    userId: string,
    selectedType: string,
    filterData?: FilterData,
): Promise<TransactionHistoryResponse> => {
    return makeRequest<TransactionHistoryResponse>({
        service: 'wallet',
        method: 'get',
        url: `/api/v1/users/wallet-ledger/${userId}/details`,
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
                startDate: formatDate(filterData?.startDate, 'YYYY-MM-DD'),
            }),
            ...(filterData?.endDate && {
                endDate: formatDate(filterData?.endDate, 'YYYY-MM-DD'),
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
