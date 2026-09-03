/**Local Import */
import { makeRequest } from '@core/network/makeRequest';
import { WithdrawRequestResponse } from '../model/trackRequestFilter.model';
import { formatDate } from '@utils';

interface WithdrawRequestParams {
    customeWithdrawRequestId?: string;
    startDate?: string | null;
    endDate?: string | null;
}

export const getWithdrawRequest = async (
    userId: string,
    pageParam: number,
    filters: WithdrawRequestParams = {},
): Promise<WithdrawRequestResponse> => {
    return makeRequest<WithdrawRequestResponse>({
        service: 'wallet',
        method: 'get',
        url: `/api/v1/users/wallet/withdraw/${userId}/all`,
        params: {
            size: '10',
            page: pageParam,
            ...(filters.customeWithdrawRequestId && {
                customeWithdrawRequestId: filters.customeWithdrawRequestId,
            }),
            ...(filters.startDate && {
                startDate: formatDate(filters.startDate, 'YYYY-MM-DD'),
            }),
            ...(filters.endDate && {
                endDate: formatDate(filters.endDate, 'YYYY-MM-DD'),
            }),
        },
    });
};
