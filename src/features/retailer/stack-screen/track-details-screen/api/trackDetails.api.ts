/** Local Imports */
import { makeRequest } from '@core/network/makeRequest';
import type {
    CommercialCalculationResponse,
    WithdrawalDetailsResponse,
} from '../model/trackDetails.model';
import type { RechargeHistoryItem } from '../../history-details-screen/model/historyDetails.model';

export const fetchServiceRechargeDetails = (
    userId: string,
    requestId: string,
) =>
    makeRequest<RechargeHistoryItem>({
        service: 'bbps',
        method: 'get',
        url: `/api/v1/users/${encodeURIComponent(
            userId,
        )}/recharge/${encodeURIComponent(requestId)}`,
    });

export const fetchWithdrawalDetails = (
    requestId: string,
): Promise<WithdrawalDetailsResponse> =>
    makeRequest<WithdrawalDetailsResponse>({
        service: 'wallet',
        method: 'get',
        url: `/api/v1/users/wallet/withdraw-details/${requestId}`,
    });

export const fetchCommercialCalculation = (
    userId: string,
    transactionCustomId: string,
): Promise<CommercialCalculationResponse> =>
    makeRequest<CommercialCalculationResponse>({
        service: 'wallet',
        method: 'get',
        url: `/api/v1/users/commercial-calculation/${encodeURIComponent(
            userId,
        )}/${encodeURIComponent(transactionCustomId)}`,
    });
