/**Local Import */
import { makeRequest } from '@core/network/makeRequest';
import { WithdrawRequestResponse } from '../model/trackRequestFilter.model';

export const getWithdrawRequest = async (
    userId: string,
    pageParam: number,
): Promise<WithdrawRequestResponse> => {
    return makeRequest<WithdrawRequestResponse>({
        service: 'wallet',
        method: 'get',
        url: `/api/v1/users/wallet/withdraw/${userId}/all`,
        params: { size: '10', page: pageParam },
    });
};
