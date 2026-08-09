import { makeRequest } from '@comp/make-request/MakeRequest';
import { LoginFormValues, LoginResponseType } from '../model/login.model';

/** Authenticates a user with their login credentials. */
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
