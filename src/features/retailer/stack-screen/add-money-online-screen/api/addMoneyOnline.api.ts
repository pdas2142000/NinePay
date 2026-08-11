import { makeRequest } from '@core/network/makeRequest';
import {
    UrbanrupeeInitialPayload,
    UrbanrupeeInitialResponse,
} from '../model/addMoneyOnline.model';

/**
 * Airpay Initial Api
 * @returns
 */
export const AirpayInitialApi = async (
    userId: string | null,
    amount: number,
): Promise<string> => {
    return makeRequest<string>({
        service: 'wallet',
        method: 'GET',
        url: `/api/v1/users/wallet/topups/test-redirect?amount=${amount}&userId=${userId}`,
    });
};

/**
 * Urbanrupee Initial Api
 */
export const UrbanrupeeInitialApi = async (
    userId: string,
    data: UrbanrupeeInitialPayload,
): Promise<UrbanrupeeInitialResponse> => {
    return makeRequest<UrbanrupeeInitialResponse, UrbanrupeeInitialPayload>({
        service: 'wallet',
        method: 'POST',
        url: `/api/v1/users/${userId}/pg/urbanrupee/utility/initiate`,
        data,
    });
};
