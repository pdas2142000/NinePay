/** Local Imports */
import { makeRequest } from '@core/network/makeRequest';
import type { WithdrawalDetailsResponse } from '../model/trackDetails.model';
import type { RechargeHistoryItem } from '../../history-details-screen/model/historyDetails.model';

export const fetchServiceRechargeDetails = (userId: string, requestId: string) =>
    makeRequest<RechargeHistoryItem>({
        service: 'bbps',
        method: 'get',
        url: `/api/v1/users/${encodeURIComponent(userId)}/recharge/${encodeURIComponent(requestId)}`,
    });

export const fetchWithdrawalDetails = (
    requestId: string,
): Promise<WithdrawalDetailsResponse> =>
    makeRequest<WithdrawalDetailsResponse>({
        service: 'wallet',
        method: 'get',
        url: `/api/v1/users/wallet/withdraw-details/${requestId}`,
    });
