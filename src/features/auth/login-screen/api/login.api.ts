import { makeRequest } from '@core/network/makeRequest';
import { LoginRequest, LoginResponseType } from '../model/login.model';

/** Authenticates a user with their login credentials. */
export const loginUser = async (
    data: LoginRequest,
): Promise<LoginResponseType> => {
    return makeRequest<LoginResponseType>({
        service: 'onboard',
        method: 'post',
        url: '/api/v1/auth/login',
        data,
    });
};
