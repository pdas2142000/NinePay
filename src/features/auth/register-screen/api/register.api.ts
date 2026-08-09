import { makeRequest } from '@comp/make-request/MakeRequest';
import {
    AadhaarVerifyOtpResponse,
    AadharRequestResponse,
    aadharType,
    emailType,
    mobileResponse,
    mobileType,
    NewUserRegisterPayloadType,
    PanVerifyResponse,
    TermAndConditionPdfResponse,
    VerifayAadharOtp,
    verifayEmailResponse,
    VerifayFiled,
    VerifayPanPayload,
    verifayPhoneResponse,
} from '../model/register.model';

/**
 * Register Phone Number
 * @param data
 * @returns
 */
export const RegisterPhoneNumberApi = async (
    data: mobileType,
): Promise<mobileResponse> => {
    return makeRequest<mobileResponse>({
        service: 'onboard',
        method: 'post',
        url: `/api/v1/sign-up/mobile/send-otp`,
        data,
    });
};

/**
 * verifay phone otp
 * @param data
 * @returns
 */
export const VerifyPhoneNumberApi = async (
    data: VerifayFiled,
): Promise<verifayPhoneResponse> => {
    return makeRequest<verifayPhoneResponse>({
        service: 'onboard',
        method: 'post',
        url: `/api/v1/sign-up/mobile/verify-otp`,
        data,
    });
};

/**
 * Register Email Id
 * @param data
 * @returns
 */
export const RegisterEmailIdApi = async (
    data: emailType,
): Promise<mobileResponse> => {
    return makeRequest<mobileResponse>({
        service: 'onboard',
        method: 'post',
        url: `/api/v1/sign-up/email/send-otp`,
        data,
    });
};

/**
 * verifay email otp
 * @param data
 * @returns
 */
export const VerifyEmailIdApi = async (
    data: VerifayFiled,
): Promise<verifayEmailResponse> => {
    return makeRequest<verifayEmailResponse>({
        service: 'onboard',
        method: 'post',
        url: `/api/v1/sign-up/email/verify-otp`,
        data,
    });
};

export const RegisterAadharApi = async (
    data: aadharType,
): Promise<AadharRequestResponse> => {
    return makeRequest<AadharRequestResponse>({
        service: 'onboard',
        method: 'post',
        url: `/api/v1/sign-up/aadhar/request-otp`,
        data,
    });
};

/**
 * verifay aadhar otp
 * @param data
 * @returns
 */
export const VerifyAadharApi = async (
    data: VerifayAadharOtp,
): Promise<AadhaarVerifyOtpResponse> => {
    return makeRequest<AadhaarVerifyOtpResponse>({
        service: 'onboard',
        method: 'post',
        url: `/api/v1/sign-up/aadhar/verify-otp`,
        data,
    });
};

/**
 * verifay Pan
 * @param data
 * @returns
 */
export const VerifyPanApi = async (
    data: VerifayPanPayload,
): Promise<PanVerifyResponse> => {
    return makeRequest<PanVerifyResponse>({
        service: 'onboard',
        method: 'post',
        url: `/api/v1/sign-up/pan/verify`,
        data,
    });
};

/**
 * Register new user
 * @param data
 * @returns
 */
export const NewUserRegisterApi = async (
    data: NewUserRegisterPayloadType,
): Promise<{ userId: string }> => {
    return makeRequest<{ userId: string }>({
        service: 'onboard',
        method: 'post',
        url: '/api/v1/users',
        data,
    });
};
/**
 * Agree declaration new user
 * @param data
 * @returns
 */
export const NewUserAgreeDeclarationApi = async (
    userId: string | null,
): Promise<void> => {
    return makeRequest<void>({
        service: 'onboard',
        method: 'post',
        url: `/api/v1/users/${userId}/agree-declaration`,
    });
};

/**
 * Agree declaration new user
 * @param data
 * @returns
 */
export const TermAndConditionPdfApi =
    async (): Promise<TermAndConditionPdfResponse> => {
        return makeRequest<TermAndConditionPdfResponse>({
            service: 'wallet',
            method: 'get',
            url: 'api/v1/public/terms-and-conditions/presigned-url',
        });
    };
