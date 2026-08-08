import { makeRequest } from '@comp/make-request/MakeRequest';
import {
    LoginResponseType,
    ResendFormValues,
} from '../../login-screen/model/login.model';
import {
    FcmResponse,
    SetNewPasswordResponse,
} from '../../set-new-password-screen/model/setNewPassword.model';
import { RegisterDeviceRequest } from '../model/otp.model';

/** Verifies the OTP supplied during the login flow. */
export const otpVerification = async (
    data: unknown,
): Promise<SetNewPasswordResponse> => {
    return makeRequest<SetNewPasswordResponse>({
        service: 'onboard',
        method: 'post',
        url: '/api/v1/auth/verify-otp',
        data,
    });
};

/** Requests a fresh login OTP. */
export const resendOtpUser = async (
    data: ResendFormValues,
): Promise<LoginResponseType> => {
    return makeRequest<LoginResponseType>({
        service: 'onboard',
        method: 'post',
        url: '/api/v1/auth/resend-otp',
        data,
    });
};

/** Registers the device token used for push notifications. */
export const addFcm = async (
    data: RegisterDeviceRequest,
): Promise<FcmResponse> => {
    return makeRequest<FcmResponse>({
        service: 'onboard',
        method: 'post',
        url: '/api/v1/device-tokens/register',
        data,
    });
};
