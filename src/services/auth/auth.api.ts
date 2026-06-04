import { ForgotPayload } from '../../models/auth-models/forgot.model';
import { LoginFormValues } from '../../models/auth-models/login.model';
import { SetNewPasswordPayload } from '../../models/auth-models/setNewPassword.model';
import {
    UserDocumentsResponse,
    UserReviewResponse,
} from '../../models/auth-models/documentReview.model';
import { ProfileDetailsFormValues } from '../../models/auth-models/profileDetails.model';
import { API, locationApi } from '../../services/config/api';
import { ChangePasswordPayloadProps } from '../../models/auth-models/changePassword.model';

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
) => {
    const response = await API.post('onboard/api/v1/users', data);
    // const response = await API.post('api/v1/users', data);
    return response.data;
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
) => {
    const response = await API.post(
        `onboard/api/v1/kyc/${userId}/documents?documentType=${documentType}`,
        // `api/v1/kyc/${userId}/documents?documentType=${documentType}`,
        formData,
        {
            headers: {
                'Content-Type': 'multipart/form-data',
            },
        },
    );

    return response.data;
};

/**
 * get user documents
 * @param userId
 * @returns
 */
export const userDocuments = async (
    userId: string,
): Promise<UserDocumentsResponse> => {
    const response = await API.get(`onboard/api/v1/kyc/${userId}`);
    // const response = await API.get(`api/v1/kyc/${userId}`);
    return response.data;
};

/**
 * get user information
 * @param userId
 * @returns
 */
export const userInformation = async (
    userId: string,
): Promise<UserReviewResponse> => {
    const response = await API.get(`onboard/api/v1/users/${userId}`);
    // const response = await API.get(`api/v1/users/${userId}`);
    return response.data;
};

/**
 * get user single document
 * @param id
 * @returns
 */
export const userSingleDocument = async (id: string): Promise<Blob> => {
    const response = await API.get(
        `onboard/api/v1/kyc/document/${id}/presigned-url`,
        // `api/v1/kyc/document/${id}/presigned-url`,
    );
    return response.data;
};

/**
 * agree declaration
 * @param id
 * @returns
 */
export const agreeDeclaration = async (id: string) => {
    const response = await API.post(
        `onboard/api/v1/users/${id}/agree-declaration`,
        // `api/v1/users/${id}/agree-declaration`,
    );
    return response.data;
};

/**
 * login user
 * @param data
 * @returns
 */
export const loginUser = async (data: LoginFormValues) => {
    const response = await API.post('onboard/api/v1/auth/login', data);
    // const response = await API.post('api/v1/auth/login', data);
    return response.data;
};

/**
 * forget password
 * @param data
 * @returns
 */
export const ForgetPasswordUser = async (data: ForgotPayload) => {
    const response = await API.post('onboard/api/v1/forget-password/otp', data);
    // const response = await API.post('api/v1/forget-password/otp', data);
    return response.data;
};

/**
 * set new password
 * @param data
 * @returns
 */
export const SetNewPassword = async (data: SetNewPasswordPayload) => {
    const response = await API.post(
        'onboard/api/v1/forget-password/confirm',
        // 'api/v1/forget-password/confirm',
        data,
    );
    return response.data;
};

/**
 * force password change
 * @param data
 * @returns
 */
export const ForcePasswordChange = async (data: ChangePasswordPayloadProps) => {
    const response = await API.post('onboard/api/v1/auth/set-password', data);
    // const response = await API.post('api/v1/auth/set-password', data);
    return response.data;
};

/**
 * OTP verification
 * @param data
 * @returns
 */
export const OtpVerification = async (data: any) => {
    const response = await API.post('onboard/api/v1/auth/verify-otp', data);
    // const response = await API.post('api/v1/auth/verify-otp', data);
    return response.data;
};
