import { makeRequest } from '@comp/make-request/MakeRequest';
import {
    FilterData,
    TransactionHistoryResponse,
} from '../../../models/content-models/history/history.modal';
import dayjs from 'dayjs';

export const TransactionHistory = async (
    userId: string,
    selectedType: string,
    filterData?: FilterData,
): Promise<TransactionHistoryResponse> => {
    const formatDate = (date: string | Date, format = 'YYYY-MM-DD'): string => {
        return dayjs(date).format(format);
    };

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
                startDate: formatDate(filterData?.startDate),
            }),
            ...(filterData?.endDate && {
                endDate: formatDate(filterData?.endDate),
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
