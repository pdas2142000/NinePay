/** Local Imports */
import { makeRequest } from '@core/network/makeRequest';
import type { WithdrawalDetailsResponse } from '../model/trackDetails.model';

export const fetchWithdrawalDetails = (
    requestId: string,
): Promise<WithdrawalDetailsResponse> =>
    makeRequest<WithdrawalDetailsResponse>({
        service: 'wallet',
        method: 'get',
        url: `/api/v1/users/wallet/withdraw-details/${requestId}`,
    });
