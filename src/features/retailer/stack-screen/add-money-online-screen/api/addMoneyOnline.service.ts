import { makeRequest } from '@comp/make-request/MakeRequest';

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
