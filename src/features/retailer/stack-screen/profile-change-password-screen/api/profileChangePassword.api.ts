import { makeRequest } from '@core/network/makeRequest';
import {
    ProfileChangePasswordRequest,
    ProfileChangePasswordResponse,
} from '../model/profileChangePassword.model';

export const changeProfilePassword = async (
    data: ProfileChangePasswordRequest,
): Promise<ProfileChangePasswordResponse> => {
    return makeRequest<
        ProfileChangePasswordResponse,
        ProfileChangePasswordRequest
    >({
        service: 'onboard',
        method: 'put',
        url: '/api/v1/auth/change-password',
        data,
    });
};
