import { makeRequest } from '@comp/make-request/MakeRequest';
import { ForgotPayload, ForgotResponse } from '../model/forgot.model';

/** Sends a password-reset OTP to the user. */
export const forgetPasswordUser = async (
    data: ForgotPayload,
): Promise<ForgotResponse> => {
    return makeRequest<ForgotResponse>({
        service: 'onboard',
        method: 'post',
        url: '/api/v1/forget-password/otp',
        data,
    });
};
