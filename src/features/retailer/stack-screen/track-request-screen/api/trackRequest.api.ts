/**Local Import */
import { makeRequest } from '@core/network/makeRequest';
import {
    TrackRequestFilterData,
    WithdrawRequestResponse,
} from '../model/trackRequestFilter.model';

export const getWithdrawRequest = async (
    userId: string,
    _filterData: TrackRequestFilterData,
    pageParam: number,
): Promise<WithdrawRequestResponse> => {
    return makeRequest<WithdrawRequestResponse>({
        service: 'wallet',
        method: 'get',
        url: `/api/v1/users/wallet/withdraw/${userId}/all`,
        params: { size: '10', page: pageParam },
    });
};
