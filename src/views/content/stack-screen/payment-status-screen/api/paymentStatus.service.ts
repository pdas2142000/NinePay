import { makeRequest } from '@comp/make-request/MakeRequest';
import { AirpayTransactionResponse } from '../model/paymentStatus.model';

/**
 * Payment status api service
 * @returns
 */
export const PaymentStatusApi = async (
    userId: string | null,
    orderId: string,
): Promise<AirpayTransactionResponse> => {
    return makeRequest<AirpayTransactionResponse>({
        service: 'wallet',
        method: 'get',
        url: `/api/v1/wallet/topups/airpay/${userId}/${orderId}/status`,
    });
};
