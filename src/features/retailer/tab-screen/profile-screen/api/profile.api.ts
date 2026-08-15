/**Local Import */
import { makeRequest } from '@core/network/makeRequest';
import {
    LogoutPayload,
    userDetailsType,
} from '../model/profile.model';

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
