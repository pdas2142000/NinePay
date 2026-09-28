/**Local Import */
import { makeRequest } from '@core/network/makeRequest';
import { TransactionHistoryResponse } from '../model/walletTransactions.model';
import { FilterData } from '../model/historyFilter.model';
import { formatDate } from '@utils';

export const walletTransactionsApi = async (
    userId: string,
    page: number,
    search: string,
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
            ...(search && { txnCustomeId: search }),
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
