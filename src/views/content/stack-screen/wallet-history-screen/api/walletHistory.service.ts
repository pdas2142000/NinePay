import { makeRequest } from '@comp/make-request/MakeRequest';
import { TransactionHistoryResponse } from '../model/walletHistory.model';
import { FilterData } from '@models/content-models/history/history.modal';
import { formatDate } from '../../../../../utils';

export const walletHistoryApi = async (
    userId: string,
    page: number,
    filterData: FilterData,
): Promise<TransactionHistoryResponse> => {
    return makeRequest<TransactionHistoryResponse>({
        service: 'wallet',
        method: 'get',
        url: `/api/v1/users/wallet-ledger/${userId}/details`,
        params: {
            page,
            size: 10,
            // Add only filter values that exist
            ...(filterData?.txnId && { txnCustomeId: filterData.txnId }),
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
