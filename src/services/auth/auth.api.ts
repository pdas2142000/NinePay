/*Local Import*/
import {
    ForgotPayload,
    ForgotResponse,
} from '../../models/auth-models/forgot.model';
import {
    LoginFormValues,
    LoginResponseType,
} from '../../models/auth-models/login.model';
import {
    SetNewPasswordPayload,
    SetNewPasswordResponse,
    FcmResponse,
} from '../../models/auth-models/setNewPassword.model';
import {
    DeclarationResponse,
    UserDocumentsResponse,
    UserReviewResponse,
} from '../../models/auth-models/documentReview.model';
import {
    ProfileDetailsFormValues,
    UserProfileResponse,
} from '../../models/auth-models/profileDetails.model';
import { locationApi } from '../../services/config/api';
import { ChangePasswordPayloadProps } from '../../models/auth-models/changePassword.model';
import { makeRequest } from '@comp/make-request/MakeRequest';
import { DocumentResponse } from '../../models/auth-models/uploadDocument.model';
import { RegisterDeviceRequest } from '@models/auth-models/otp.model';

/**
 * get location by pincode
 * @param pincode
 * @returns
 */
export const getLocationByPincode = async (pincode: string) => {
    const response = await locationApi.get(`/${pincode}`);
    return response.data;
};

/**
 * user registration personal details
 * @param data
 * @returns
 */
export const registerUserPersonalDetails = async (
    data: ProfileDetailsFormValues,
): Promise<UserProfileResponse> => {
    return makeRequest({
        service: 'onboard',
        method: 'post',
        url: '/api/v1/users',
        data,
    });
};

/**
 * upload documents
 * @param formData
 * @param userId
 * @param documentType
 * @returns
 */
export const documentUpload = async (
    formData: FormData,
    userId: string,
    documentType: string,
): Promise<DocumentResponse> => {
    return makeRequest<DocumentResponse>({
        service: 'onboard',
        method: 'post',
        url: `/api/v1/kyc/${userId}/documents`,
        params: {
            documentType,
        },
        data: formData,
    });
};

/**
 * get user documents
 * @param userId
 * @returns
 */
export const userDocuments = async (
    userId: string,
): Promise<UserDocumentsResponse> => {
    return makeRequest<UserDocumentsResponse>({
        service: 'onboard',
        method: 'get',
        url: `/api/v1/kyc/${userId}`,
    });
};

/**
 * get user information
 * @param userId
 * @returns
 */
export const userInformation = async (
    userId: string,
): Promise<UserReviewResponse> => {
    return makeRequest<UserReviewResponse>({
        service: 'onboard',
        method: 'get',
        url: `/api/v1/users/${userId}`,
    });
};

/**
 * get user single document
 * @param id
 * @returns
 */
export const userSingleDocument = async (
    id: string,
    apiType?: string,
): Promise<Blob> => {
    return makeRequest<Blob>({
        service: apiType === 'shop' ? 'wallet' : 'onboard',
        method: 'get',
        url:
            apiType === 'shop'
                ? `/api/v1/admin/wallet-kyc/document/${id}/presigned-url`
                : `/api/v1/kyc/document/${id}/presigned-url`,
    });
};

/**
 * agree declaration
 * @param id
 * @returns
 */
export const agreeDeclaration = async (
    id: string,
): Promise<DeclarationResponse> => {
    return makeRequest({
        service: 'onboard',
        method: 'post',
        url: `/api/v1/users/${id}/agree-declaration`,
    });
};

/**
 * login user
 * @param data
 * @returns
 */
export const loginUser = async (
    data: LoginFormValues,
): Promise<LoginResponseType> => {
    return makeRequest<LoginResponseType>({
        service: 'onboard',
        method: 'post',
        url: '/api/v1/auth/login',
        data,
    });
};

/**
 * forget password
 * @param data
 * @returns
 */
export const ForgetPasswordUser = async (
    data: ForgotPayload,
): Promise<ForgotResponse> => {
    return makeRequest({
        service: 'onboard',
        method: 'post',
        url: '/api/v1/forget-password/otp',
        data,
    });
};

/**
 * set new password
 * @param data
 * @returns
 */
export const SetNewPassword = async (
    data: SetNewPasswordPayload,
): Promise<ForgotResponse> => {
    return makeRequest({
        service: 'onboard',
        method: 'post',
        url: '/api/v1/forget-password/confirm',
        data,
    });
};

/**
 * force password change
 * @param data
 * @returns
 */
export const ForcePasswordChange = async (
    data: ChangePasswordPayloadProps,
): Promise<SetNewPasswordResponse> => {
    return makeRequest<SetNewPasswordResponse>({
        service: 'onboard',
        method: 'post',
        url: '/api/v1/auth/set-password',
        data,
    });
};

/**
 * OTP verification
 * @param data
 * @returns
 */
// export const OtpVerification = async (data: any) => {
//     const response = await API.post('onboard/api/v1/auth/verify-otp', data);
//     return response.data;
// };

export const OtpVerification = async (
    data: any,
): Promise<SetNewPasswordResponse> => {
    return makeRequest<SetNewPasswordResponse>({
        service: 'onboard',
        method: 'post',
        url: '/api/v1/auth/verify-otp',
        data,
    });
};

export const AddFCM = async (
    data: RegisterDeviceRequest,
): Promise<FcmResponse> => {
    return makeRequest<FcmResponse>({
        service: 'onboard',
        method: 'post',
        url: '/api/v1/device-tokens/register',
        data,
    });
};
