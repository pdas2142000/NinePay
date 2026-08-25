/**Network */
import { makeRequest } from '@core/network/makeRequest';

/**Types */
import type { BbpsTransactionHistoryResponse } from '../model/historyDetails.model';

const BBPS_HISTORY_PAGE_SIZE = 10;

export const getBbpsTransactionHistory = (
    userId: string,
    page: number,
    search: string,
): Promise<BbpsTransactionHistoryResponse> =>
    makeRequest<BbpsTransactionHistoryResponse>({
        service: 'bbps',
        method: 'get',
        url: `/api/v1/users/bbps/${userId}/transactions/all`,
        params: {
            page,
            size: BBPS_HISTORY_PAGE_SIZE,
            search,
        },
    });
