/**Local Imports */
import { makeRequest } from '@core/network/makeRequest';
import {
    WithdrawMoneyOfflineMutationParams,
    WithdrawMoneyOfflineResponse,
} from '../model/withdrawMoneyOffline.model';

export const withdrawMoneyOffline = ({
    userId,
    payload,
}: WithdrawMoneyOfflineMutationParams): Promise<WithdrawMoneyOfflineResponse> =>
    makeRequest<WithdrawMoneyOfflineResponse, typeof payload>({
        service: 'wallet',
        method: 'post',
        url: `/api/v1/users/wallet/${userId}/withdraw`,
        data: payload,
    });
