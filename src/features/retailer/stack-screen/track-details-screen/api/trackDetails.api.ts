/** Local Imports */
import { makeRequest } from '@core/network/makeRequest';
import type {
    CommercialCalculationResponse,
    PaymentRequestDetailsResponse,
    WithdrawalDetailsResponse,
} from '../model/trackDetails.model';
import type { RechargeHistoryItem } from '../../history-details-screen/model/historyDetails.model';

export const fetchServiceRechargeDetails = (
    userId: string,
    requestId: string,
) =>
    makeRequest<RechargeHistoryItem>({
        service: 'wallet',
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

export const fetchPaymentRequestDetails = (
    retailerId: string,
    cmsTxnId: string,
): Promise<PaymentRequestDetailsResponse> =>
    makeRequest<PaymentRequestDetailsResponse>({
        service: 'wallet',
        method: 'get',
        url: `/api/v1/users/cmsninepay/requests/${encodeURIComponent(
            retailerId,
        )}/${encodeURIComponent(cmsTxnId)}`,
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
