/**Network */
import { makeRequest } from '@core/network/makeRequest';

/**Types */
import type {
    BbpsHistoryFilterData,
    BbpsTransactionHistoryResponse,
    RechargeHistoryResponse,
} from '../model/historyDetails.model';
import { formatDate } from '@utils';

const BBPS_HISTORY_PAGE_SIZE = 10;

export const getRechargeHistory = (
    userId: string,
    page: number,
    accountNumber: string,
    filterData: BbpsHistoryFilterData,
): Promise<RechargeHistoryResponse> =>
    makeRequest<RechargeHistoryResponse>({
        service: 'wallet',
        method: 'get',
        url: `/api/v1/users/${encodeURIComponent(userId)}/recharge/history`,
        params: {
            page,
            size: 10,
            // Recharge accepts accountNumber/status/fromDate/toDate as query params.
            ...(accountNumber.trim() && {
                accountNumber: accountNumber.trim(),
            }),
            ...(filterData.transactionStatus && {
                status: filterData.transactionStatus.trim().toUpperCase(),
            }),
            ...(filterData.startDate && {
                fromDate: formatDate(filterData.startDate, 'YYYY-MM-DD'),
            }),
            ...(filterData.endDate && {
                toDate: formatDate(filterData.endDate, 'YYYY-MM-DD'),
            }),
        },
    });

export const getBbpsTransactionHistory = (
    userId: string,
    page: number,
    search: string,
    filterData: BbpsHistoryFilterData,
): Promise<BbpsTransactionHistoryResponse> =>
    makeRequest<BbpsTransactionHistoryResponse>({
        service: 'wallet',
        method: 'get',
        url: `/api/v1/users/bbps/${userId}/transactions/all`,
        params: {
            page,
            size: BBPS_HISTORY_PAGE_SIZE,
            // Add optional search/filter params only when the user selected them.
            ...(search && { search }),
            ...(filterData.startDate && {
                startDate: formatDate(filterData.startDate, 'YYYY-MM-DD'),
            }),
            ...(filterData.endDate && {
                endDate: formatDate(filterData.endDate, 'YYYY-MM-DD'),
            }),
            ...(filterData.transactionStatus && {
                transactionStatus: filterData.transactionStatus,
            }),
            ...(filterData.billerCategory && {
                billerCategory: filterData.billerCategory,
            }),
            ...(filterData.paymentMode && {
                paymentMode: filterData.paymentMode,
            }),
        },
    });
