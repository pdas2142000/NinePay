import { makeRequest } from '@comp/make-request/MakeRequest';
import {
    KYCSubmission,
    LogoutPayload,
    userDetailsType,
} from '@models/content-models/profile/profile.model';

export const userDetails = async (userId: string): Promise<userDetailsType> => {
    return makeRequest<userDetailsType>({
        service: 'wallet',
        method: 'get',
        url: `/api/v1/users/wallet/${userId}`,
    });
};

export const userLogout = async (data: LogoutPayload): Promise<void> => {
    return makeRequest({
        service: 'onboard',
        method: 'delete',
        url: `/api/v1/device-tokens/logout`,
        data,
    });
};

export const userKycDetails = async (
    userId: string,
): Promise<KYCSubmission> => {
    return makeRequest<KYCSubmission>({
        service: 'onboard',
        method: 'get',
        url: `/api/v1/kyc/${userId}`,
    });
};
